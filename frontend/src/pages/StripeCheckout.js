// import React, { useEffect, useRef } from "react";
// import { useSelector } from 'react-redux';
// import { selectCurrentOrder } from "../features/order/orderSlice";

// export default function PayPalCheckout() {
//   const paypal = useRef();
//   const currentOrder = useSelector(selectCurrentOrder);

//   useEffect(() => {
//     if (!window.paypal) {
//       console.error("PayPal SDK not loaded");
//       return;
//     }

//     if (!currentOrder || !currentOrder.id) {
//       console.warn("No currentOrder available yet — skipping PayPal Buttons render");
//       return;
//     }

//     // clear previous render
//     const container = paypal.current;
//     if (container) container.innerHTML = "";

//     const buttons = window.paypal.Buttons({
//       createOrder: (data, actions) => {
//         // ensure amount is string with 2 decimals
//         const amount = Number(currentOrder.totalAmount || 0).toFixed(2);
//         return actions.order.create({
//           intent: "CAPTURE",
//           purchase_units: [
//             {
//               description: `Order #${currentOrder.id}`,
//               amount: {
//                 currency_code: "USD",
//                 value: String(amount),
//               },
//             },
//           ],
//         });
//       },
//       onApprove: async (data, actions) => {
//         try {
//           const order = await actions.order.capture();
//           // Send verification to backend (route is mounted under /orders)
//           await fetch("/orders/verify-paypal-payment", {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({
//               orderId: currentOrder.id,
//               paypalOrderId: data.orderID,
//               paypalPaymentId: order.id,
//             }),
//           });
//           window.location.href = "/order-success";
//         } catch (err) {
//           console.error("PayPal onApprove error:", err);
//         }
//       },
//       onError: (err) => {
//         console.error("PayPal Checkout Error:", err);
//       },
//     });
//     buttons
//       .render(container)
//       .catch((err) => console.error("PayPal Buttons render failed:", err));

//     return () => {
//       try {
//         buttons.close && buttons.close();
//       } catch (e) {}
//       if (container) container.innerHTML = "";
//     };
//   }, [currentOrder]);

//   return (
//     <div className="max-w-md mx-auto p-4">
//       <div ref={paypal}></div>
//     </div>
//   );
// }






// import React, { useEffect, useRef } from "react";
// import { useSelector } from 'react-redux';
// import { selectCurrentOrder } from "../features/order/orderSlice";

// export default function PayPalCheckout() {
//   const paypal = useRef();
//   const currentOrder = useSelector(selectCurrentOrder);
//   const API_BASE = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080';

//   useEffect(() => {
//     if (!window.paypal) {
//       console.error("PayPal SDK not loaded");
//       return;
//     }

//     if (!currentOrder || !currentOrder.id) {
//       console.warn("No currentOrder available yet — skipping PayPal Buttons render");
//       return;
//     }

//     // clear previous render
//     const container = paypal.current;
//     if (container) container.innerHTML = "";

//     const buttons = window.paypal.Buttons({
//       createOrder: () => {
//         // ensure amount is string with 2 decimals
//         const amount = Number(currentOrder.totalAmount || 0).toFixed(2);
        
//         // Call your backend to create the order
//         return fetch(`${API_BASE}/orders/create-paypal-order`, {
//           method: 'POST',
//           headers: { 
//             'Content-Type': 'application/json' 
//           },
//           credentials: 'include',
//           body: JSON.stringify({ 
//             orderId: currentOrder.id, 
//             amount: amount 
//           })
//         })
//         .then(res => {
//           if (!res.ok) {
//             return res.text().then(text => {
//               console.error('Server error response:', text);
//               throw new Error('Failed to create order with PayPal');
//             });
//           }
//           return res.json();
//         })
//         .then(data => {
//           console.log('PayPal order created successfully:', data);
//           return data.id;
//         });
//       },
//       onApprove: async (data, actions) => {
//         try {
//           const order = await actions.order.capture();
//           console.log('PayPal capture successful:', order);
          
//           // Verify payment with your backend
//           await fetch(`${API_BASE}/orders/verify-paypal-payment`, {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             credentials: 'include',
//             body: JSON.stringify({
//               orderId: currentOrder.id,
//               paypalOrderId: data.orderID,
//               paypalPaymentId: order.id,
//             }),
//           });
//           window.location.href = "/order-success";
//         } catch (err) {
//           console.error("PayPal onApprove error:", err);
//         }
//       },
//       onError: (err) => {
//         console.error("PayPal Checkout Error:", err);
//       },
//     });

//     buttons
//       .render(container)
//       .catch((err) => console.error("PayPal Buttons render failed:", err));

//     return () => {
//       try {
//         buttons.close && buttons.close();
//       } catch (e) {}
//       if (container) container.innerHTML = "";
//     };
//   }, [currentOrder, API_BASE]);

//   return (
//     <div className="max-w-md mx-auto p-4">
//       <div ref={paypal}></div>
//     </div>
//   );
// }







// import React, { useEffect, useRef } from "react";
// import { useSelector } from 'react-redux';
// import { selectCurrentOrder } from "../features/order/orderSlice";

// export default function PayPalCheckout() {
//   const paypal = useRef();
//   const currentOrder = useSelector(selectCurrentOrder);
//   const API_BASE = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080';

//   useEffect(() => {
//     if (!window.paypal) {
//       console.error("PayPal SDK not loaded");
//       return;
//     }

//     if (!currentOrder || !currentOrder.id) {
//       console.warn("No currentOrder available yet — skipping PayPal Buttons render");
//       return;
//     }

//     // clear previous render
//     const container = paypal.current;
//     if (container) container.innerHTML = "";

//     const buttons = window.paypal.Buttons({
//       // Use the inline function version which is more reliable
//       createOrder: async () => {
//         // ensure amount is string with 2 decimals
//         const amount = Number(currentOrder.totalAmount || 0).toFixed(2);
        
//         // Direct PayPal order creation without backend
//         // This is simpler and avoids the 'Failed to fetch' error
//         return window.paypal.Checkout.instances[0].createOrder({
//           purchase_units: [
//             {
//               amount: {
//                 currency_code: 'USD',
//                 value: amount
//               },
//               description: `Order #${currentOrder.id}`
//             }
//           ]
//         });
//       },
//       onApprove: async (data, actions) => {
//         try {
//           const orderData = await actions.order.capture();
//           console.log("PayPal Capture Successful", orderData);
          
//           // Now notify your backend about the successful payment
//           await fetch(`${API_BASE}/orders/verify-paypal-payment`, {
//             method: 'POST',
//             headers: {
//               'Content-Type': 'application/json',
//             },
//             credentials: 'include',
//             body: JSON.stringify({
//               orderId: currentOrder.id,
//               paypalOrderId: data.orderID,
//               paypalPaymentId: orderData.id || orderData.purchase_units[0].payments.captures[0].id,
//             })
//           });
          
//           // Redirect to success page
//           window.location.href = "/order-success";
//         } catch (err) {
//           console.error("PayPal onApprove error:", err);
//           alert("Payment failed. Please try again.");
//         }
//       },
//       onCancel: () => {
//         console.log("Payment cancelled");
//       },
//       onError: (err) => {
//         console.error("PayPal Checkout Error:", err);
//       }
//     });

//     buttons
//       .render(container)
//       .catch((err) => console.error("PayPal Buttons render failed:", err));

//     return () => {
//       try {
//         buttons.close && buttons.close();
//       } catch (e) {}
//       if (container) container.innerHTML = "";
//     };
//   }, [currentOrder, API_BASE]);

//   return (
//     <div className="max-w-md mx-auto p-4">
//       <div ref={paypal}></div>
//     </div>
//   );
// }





import React, { useEffect, useRef } from "react";
import { useSelector } from 'react-redux';
import { selectCurrentOrder } from "../features/order/orderSlice";

export default function PayPalCheckout() {
  const paypal = useRef();
  const currentOrder = useSelector(selectCurrentOrder);
  const API_BASE = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080';

  useEffect(() => {
    if (!window.paypal) {
      console.error("PayPal SDK not loaded");
      return;
    }

    if (!currentOrder || !currentOrder.id) {
      console.warn("No currentOrder available yet — skipping PayPal Buttons render");
      return;
    }

    // clear previous render
    const container = paypal.current;
    if (container) container.innerHTML = "";

    const buttons = window.paypal.Buttons({
      // Simplified direct approach
      createOrder: (data, actions) => {
        // ensure amount is string with 2 decimals
        const amount = Number(currentOrder.totalAmount || 0).toFixed(2);
        
        return actions.order.create({
          purchase_units: [
            {
              amount: {
                currency_code: 'USD',
                value: amount
              },
              description: `Order #${currentOrder.id}`
            }
          ]
        });
      },
      onApprove: async (data, actions) => {
        try {
          // Capture the funds from the transaction
          const orderData = await actions.order.capture();
          console.log("PayPal payment successful", orderData);
          
          // Notify your server about the successful payment
          await fetch(`${API_BASE}/orders/verify-paypal-payment`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            credentials: 'include',
            body: JSON.stringify({
              orderId: currentOrder.id,
              paypalOrderId: data.orderID,
              paypalPaymentId: orderData.purchase_units[0].payments.captures[0].id
            })
          });
          
          // Redirect to success page
          window.location.href = "/order-success";
        } catch (err) {
          console.error("PayPal onApprove error:", err);
          alert("Payment processing failed. Please try again.");
        }
      },
      onCancel: () => {
        console.log("PayPal payment cancelled");
      },
      onError: (err) => {
        console.error("PayPal Checkout Error:", err);
      }
    });

    buttons
      .render(container)
      .catch((err) => console.error("PayPal Buttons render failed:", err));

    return () => {
      if (container) container.innerHTML = "";
    };
  }, [currentOrder, API_BASE]);

  return (
    <div className="max-w-md mx-auto p-4">
      <div ref={paypal}></div>
    </div>
  );
}