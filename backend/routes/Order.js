// const express = require('express');
// const { createOrder, fetchOrdersByUser, deleteOrder, updateOrder,fetchAllOrders } = require('../controller/Order');

// const router = express.Router();
// //  /orders is already added in base path
// router.post('/', createOrder)
//       .get('/own/', fetchOrdersByUser)
//       .delete('/:id', deleteOrder)
//       .patch('/:id', updateOrder)
//       .get('/',fetchAllOrders)
//       .post('/verify-paypal-payment', async (req, res) => {
//         try {
//           const { orderId, paypalOrderId, paypalPaymentId } = req.body;
          
//           // Update order with payment details
//           const order = await Order.findByIdAndUpdate(
//             orderId,
//             {
//               status: 'confirmed',
//               paymentId: paypalPaymentId,
//               paymentProvider: 'paypal',
//               paymentStatus: 'completed'
//             },
//             { new: true }
//           );
    
//           if (!order) {
//             return res.status(404).json({ message: 'Order not found' });
//           }
    
//           res.json({ success: true, order });
//         } catch (err) {
//           console.error('PayPal verification error:', err);
//           res.status(500).json({ message: 'Error processing payment verification' });
//         }
//       })


// exports.router = router;



// const express = require('express');
// const { createOrder, fetchOrdersByUser, deleteOrder, updateOrder, fetchAllOrders } = require('../controller/Order');
// // add Order model import for the verify route
// const { Order } = require('../model/Order');

// const router = express.Router();
// //  /orders is already added in base path
// router.post('/', createOrder)
//       .get('/own/', fetchOrdersByUser)
//       .delete('/:id', deleteOrder)
//       .patch('/:id', updateOrder)
//       .get('/',fetchAllOrders)
//       .post('/verify-paypal-payment', async (req, res) => {
//         try {
//           const { orderId, paypalOrderId, paypalPaymentId } = req.body;
          
//           // Update order with payment details
//           const order = await Order.findByIdAndUpdate(
//             orderId,
//             {
//               status: 'confirmed',
//               paymentId: paypalPaymentId,
//               paymentProvider: 'paypal',
//               paymentStatus: 'completed'
//             },
//             { new: true }
//           );
    
//           if (!order) {
//             return res.status(404).json({ message: 'Order not found' });
//           }
    
//           res.json({ success: true, order });
//         } catch (err) {
//           console.error('PayPal verification error:', err);
//           res.status(500).json({ message: 'Error processing payment verification' });
//         }
//       })


// exports.router = router


// // ...existing code...
// const express = require('express');
// const { createOrder, fetchOrdersByUser, deleteOrder, updateOrder, fetchAllOrders } = require('../controller/Order');
// const { Order } = require('../model/Order');

// const router = express.Router();

// // ...existing route registrations...
// router.post('/', createOrder)
//       .get('/own/', fetchOrdersByUser)
//       .delete('/:id', deleteOrder)
//       .patch('/:id', updateOrder)
//       .get('/', fetchAllOrders);

// // NEW: create-paypal-order (server-side) - returns { id: 'PAYPAL_ORDER_ID' }
// router.post('/create-paypal-order', async (req, res) => {
//   try {
//     const { orderId, amount } = req.body;
//     if (!amount) return res.status(400).json({ message: 'Missing amount' });

//     // Get access token from PayPal
//     const tokenResp = await fetch('https://api-m.sandbox.paypal.com/v1/oauth2/token', {
//       method: 'POST',
//       headers: {
//         'Authorization': 'Basic ' + Buffer.from(`${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`).toString('base64'),
//         'Content-Type': 'application/x-www-form-urlencoded'
//       },
//       body: 'grant_type=client_credentials'
//     });

//     const tokenJson = await tokenResp.json();
//     if (!tokenResp.ok) {
//       console.error('PayPal token error', tokenResp.status, tokenJson);
//       return res.status(tokenResp.status).json(tokenJson);
//     }
//     const accessToken = tokenJson.access_token;

//     // Create PayPal order
//     const createResp = await fetch('https://api-m.sandbox.paypal.com/v2/checkout/orders', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//         'Authorization': `Bearer ${accessToken}`
//       },
//       body: JSON.stringify({
//         intent: 'CAPTURE',
//         purchase_units: [
//           {
//             reference_id: String(orderId || ''),
//             amount: {
//               currency_code: 'USD',
//               value: String(amount)
//             }
//           }
//         ]
//       })
//     });

//     const createJson = await createResp.json();
//     if (!createResp.ok) {
//       console.error('PayPal create order failed:', createResp.status, createJson);
//       return res.status(createResp.status).json(createJson);
//     }

//     // MUST return { id: 'PAYPAL_ORDER_ID' }
//     return res.json({ id: createJson.id, raw: createJson });
//   } catch (err) {
//     console.error('create-paypal-order error:', err);
//     return res.status(500).json({ message: err.message || 'Server error' });
//   }
// });

// // existing verify route...
// // ...existing code...
// router.post('/verify-paypal-payment', async (req, res) => {
//   // ...existing verify-paypal-payment implementation...
// });

// // ...existing code...
// exports.router = router
// // ...existing code...












// const express = require('express');
// const { createOrder, fetchOrdersByUser, deleteOrder, updateOrder, fetchAllOrders } = require('../controller/Order');
// const { Order } = require('../model/Order');

// const router = express.Router();

// router.post('/', createOrder)
//       .get('/own/', fetchOrdersByUser)
//       .delete('/:id', deleteOrder)
//       .patch('/:id', updateOrder)
//       .get('/', fetchAllOrders);

// // Create PayPal order
// router.post('/create-paypal-order', async (req, res) => {
//   try {
//     const { orderId, amount } = req.body;
//     if (!orderId || !amount) {
//       return res.status(400).json({ message: 'orderId and amount required' });
//     }

//     // (Optional) Validate order exists & amount matches
//     const orderDoc = await Order.findById(orderId);
//     if (!orderDoc) {
//       return res.status(404).json({ message: 'Order not found' });
//     }
//     // Basic sanity (not strict monetary equality due to decimals)
//     if (Number(orderDoc.totalAmount).toFixed(2) !== Number(amount).toFixed(2)) {
//       return res.status(400).json({ message: 'Amount mismatch' });
//     }

//     // OAuth token
//     const tokenResp = await fetch('https://api-m.sandbox.paypal.com/v1/oauth2/token', {
//       method: 'POST',
//       headers: {
//         'Authorization': 'Basic ' + Buffer
//           .from(`${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`)
//           .toString('base64'),
//         'Content-Type': 'application/x-www-form-urlencoded'
//       },
//       body: 'grant_type=client_credentials'
//     });
//     const tokenJson = await tokenResp.json();
//     if (!tokenResp.ok) {
//       console.error('PayPal token error', tokenJson);
//       return res.status(500).json({ message: 'PayPal auth failed' });
//     }

//     // Create order with PayPal
//     const createResp = await fetch('https://api-m.sandbox.paypal.com/v2/checkout/orders', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//         'Authorization': `Bearer ${tokenJson.access_token}`
//       },
//       body: JSON.stringify({
//         intent: 'CAPTURE',
//         purchase_units: [
//           {
//             reference_id: String(orderId),
//             amount: {
//               currency_code: 'USD',
//               value: String(amount)
//             }
//           }
//         ]
//       })
//     });
//     const createJson = await createResp.json();
//     if (!createResp.ok) {
//       console.error('PayPal create error', createJson);
//       return res.status(500).json({ message: 'Failed to create PayPal order' });
//     }

//     res.json({ id: createJson.id });
//   } catch (err) {
//     console.error('create-paypal-order exception', err);
//     res.status(500).json({ message: 'Server error creating PayPal order' });
//   }
// });

// // Verify after capture
// router.post('/verify-paypal-payment', async (req, res) => {
//   try {
//     const { orderId, paypalOrderId, paypalPaymentId } = req.body;
//     if (!orderId || !paypalPaymentId) {
//       return res.status(400).json({ message: 'orderId & paypalPaymentId required' });
//     }

//     const order = await Order.findByIdAndUpdate(
//       orderId,
//       {
//         status: 'confirmed',
//         paymentId: paypalPaymentId,
//         paymentProvider: 'paypal',
//         paymentStatus: 'completed'
//       },
//       { new: true }
//     );

//     if (!order) {
//       return res.status(404).json({ message: 'Order not found' });
//     }

//     res.json({ success: true, order });
//   } catch (err) {
//     console.error('verify-paypal-payment error', err);
//     res.status(500).json({ message: 'Verification failed' });
//   }
// });

// exports.router = router;

const express = require('express');
const { createOrder, fetchOrdersByUser, deleteOrder, updateOrder, fetchAllOrders } = require('../controller/Order');
const { Order } = require('../model/Order');

const router = express.Router();

// Existing routes
router.post('/', createOrder)
      .get('/own/', fetchOrdersByUser)
      .delete('/:id', deleteOrder)
      .patch('/:id', updateOrder)
      .get('/', fetchAllOrders);

// Add PayPal specific routes
router.post('/create-paypal-order', async (req, res) => {
  try {
    const { orderId, amount } = req.body;
    
    // Verify order exists in your database
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    // This would typically involve calling PayPal's API
    // For now, we're creating a simple response
    res.json({
      id: 'PAYPAL-' + Date.now(), // Generate a mock order ID
      status: 'CREATED',
      links: [
        {
          rel: 'approve',
          href: 'https://www.sandbox.paypal.com/checkoutnow'
        }
      ]
    });
  } catch (err) {
    console.error('Error creating PayPal order:', err);
    res.status(500).json({ message: 'Failed to create PayPal order', error: err.message });
  }
});

router.post('/verify-paypal-payment', async (req, res) => {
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
});

exports.router = router;