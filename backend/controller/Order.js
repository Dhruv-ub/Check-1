const { Order } = require("../model/Order");
const { Product } = require("../model/Product");
const { User } = require("../model/User");
const { sendMail, invoiceTemplate } = require("../services/common");

exports.fetchOrdersByUser = async (req, res) => {
    const { id } = req.user;
    try {
      const orders = await Order.find({ user: id });
  
      res.status(200).json(orders);
    } catch (err) {
      res.status(400).json(err);
    }
  };
  
  exports.createOrder = async (req, res) => {
    const order = new Order(req.body);
    // here we have to update stocks;
    
    for(let item of order.items){
       let product =  await Product.findOne({_id:item.product.id})
       product.$inc('stock',-1*item.quantity);
       // for optimum performance we should make inventory outside of product.
       await product.save()
    }

    try {
      const doc = await order.save();
      const user = await User.findById(order.user)
       // we can use await for this also 
       sendMail({to:user.email,html:invoiceTemplate(order),subject:'Order Received' })
             
      res.status(201).json(doc);
    } catch (err) {
      res.status(400).json(err);
    }
  };
  
  exports.deleteOrder = async (req, res) => {
      const { id } = req.params;
      try {
      const order = await Order.findByIdAndDelete(id);
      res.status(200).json(order);
    } catch (err) {
      res.status(400).json(err);
    }
  };
  
  exports.updateOrder = async (req, res) => {
    const { id } = req.params;
    try {
      const order = await Order.findByIdAndUpdate(id, req.body, {
        new: true,
      });
      res.status(200).json(order);
    } catch (err) {
      res.status(400).json(err);
    }
  };

  exports.fetchAllOrders = async (req, res) => {
    // sort = {_sort:"price",_order="desc"}
    // pagination = {_page:1,_limit=10}
    let query = Order.find({deleted:{$ne:true}});
    let totalOrdersQuery = Order.find({deleted:{$ne:true}});
  
    
    if (req.query._sort && req.query._order) {
      query = query.sort({ [req.query._sort]: req.query._order });
    }
  
    const totalDocs = await totalOrdersQuery.count().exec();
    console.log({ totalDocs });
  
    if (req.query._page && req.query._limit) {
      const pageSize = req.query._limit;
      const page = req.query._page;
      query = query.skip(pageSize * (page - 1)).limit(pageSize);
    }
  
    try {
      const docs = await query.exec();
      res.set('X-Total-Count', totalDocs);
      res.status(200).json(docs);
    } catch (err) {
      res.status(400).json(err);
    }
  };
  





  
  // Add these at the end of the file

exports.createPayPalOrder = async (req, res) => {
  try {
    const { orderId, amount } = req.body;
    
    // Verify order exists
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    // In a real implementation, you would call PayPal's API here
    // For now, returning a mock response
    res.json({
      id: 'PAYPAL-' + Date.now(),
      status: 'CREATED'
    });
    
  } catch (err) {
    console.error('Error creating PayPal order:', err);
    res.status(500).json({ message: 'Failed to create order', error: err.message });
  }
};

exports.verifyPayPalPayment = async (req, res) => {
  try {
    const { orderId, paypalOrderId, paypalPaymentId } = req.body;
    
    // Update order with payment details
    const order = await Order.findByIdAndUpdate(
      orderId,
      {
        status: 'confirmed',
        paymentStatus: 'completed',
        paymentId: paypalPaymentId,
        paymentProvider: 'paypal'
      },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json({ success: true, order });
  } catch (err) {
    console.error('PayPal verification error:', err);
    res.status(500).json({ message: 'Error processing payment verification' });
  }
};