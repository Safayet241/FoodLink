
import React, { useEffect, useState } from 'react'
import './Orders.css'

const Orders = () => {

    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)

    const fetchOrders = async () => {

        try {

            const response = await fetch(
                'http://localhost:4000/api/order/list'
            )

            const result = await response.json()

            if (result.success) {
                setOrders(result.data)
            }

        } catch (error) {

            console.log('Error fetching orders:', error)

        } finally {

            setLoading(false)

        }

    }


    useEffect(() => {
        fetchOrders()
    }, [])


    const updateStatus = async (orderId, status) => {

        try {

            const response = await fetch(
                'http://localhost:4000/api/order/status',
                {
                    method: 'POST',

                    headers: {
                        'Content-Type': 'application/json'
                    },

                    body: JSON.stringify({
                        orderId,
                        status
                    })
                }
            )

            const result = await response.json()

            if (result.success) {

                setOrders(prevOrders =>
                    prevOrders.map(order =>
                        order._id === orderId
                            ? { ...order, status: status }
                            : order
                    )
                )

                alert('Order status updated')

            } else {

                alert(result.message)

            }

        } catch (error) {

            console.log('Status update error:', error)

            alert('Something went wrong')

        }

    }


    if (loading) {
        return <p>Loading orders...</p>
    }


    return (
        <div className="orders">

            <h2>All Orders</h2>

            {orders.length === 0 ? (

                <p className="no-orders">
                    No orders found
                </p>

            ) : (

                orders.map((order) => (

                    <div
                        className="order-card"
                        key={order._id}
                    >

                        <div className="order-icon">
                            📦
                        </div>


                        <div className="order-details">

                            <h3>
                                Order #{order._id.slice(-6)}
                            </h3>

                            <p>
                                <strong>Customer:</strong>{' '}
                                {order.address.firstName}{' '}
                                {order.address.lastName}
                            </p>

                            <p>
                                <strong>Phone:</strong>{' '}
                                {order.address.phone}
                            </p>

                            <p>
                                <strong>Address:</strong>{' '}
                                {order.address.street},{' '}
                                {order.address.city},{' '}
                                {order.address.state}
                            </p>


                            <div className="order-foods">

                                {order.items.map((item) => (

                                    <div
                                        className="order-food"
                                        key={item._id}
                                    >

                                        <img
                                            src={`http://localhost:4000/images/${item.image}`}
                                            alt={item.name}
                                        />

                                        <div>

                                            <p>{item.name}</p>

                                            <span>
                                                ৳{item.price} × {item.quantity}
                                            </span>

                                        </div>

                                    </div>

                                ))}

                            </div>

                        </div>


                        <div className="order-right">

                            <p>
                                <strong>Total:</strong>
                            </p>

                            <h3>
                                ৳{order.amount}
                            </h3>

                            <p>
                                {order.paymentMethod}
                            </p>


                            <select
                                value={order.status}
                                onChange={(event) =>
                                    updateStatus(
                                        order._id,
                                        event.target.value
                                    )
                                }
                            >

                                <option value="Food Processing">
                                    Food Processing
                                </option>

                                <option value="Out for Delivery">
                                    Out for Delivery
                                </option>

                                <option value="Delivered">
                                    Delivered
                                </option>

                            </select>

                        </div>

                    </div>

                ))

            )}

        </div>
    )
}

export default Orders


 
