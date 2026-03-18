import React, { useState } from 'react';
import { CiHeart } from "react-icons/ci";
import { ImCross } from "react-icons/im";
import './BidAmount.css'

const BidAmount = ({ bidCarLists, handleRemoveBidcar }) => {



    return (
        <div className='shadow-xl/20 py-10'>
            <div className="bid-amount-heading flex justify-center items-center gap-2 text-3xl mb-2">
                <CiHeart />
                <h3>Favorite <span className='text-red-700'>Cars</span></h3>
            </div>
            <hr />
            <div className="bid-lists-container py-10 px-2 text-center">
                {
                    bidCarLists.length > 0 ? <div>
                        <div className="overflow-x-auto">
                            <table className="table">
                                <tbody>
                                    {/* row 1 */}
                                    {bidCarLists.map(bidCarList => <tr key={bidCarList.id}>
                                        <td>
                                            <div className="flex items-center gap-3">
                                                <div className="avatar">
                                                    <div className="mask mask-circle h-8 w-8">
                                                        <img
                                                            src={bidCarList.image}
                                                            alt={bidCarList.carModel} />
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="font-bold">{bidCarList.carModel}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            ৳{bidCarList.currentBid}
                                        </td>
                                        <th className={`text-center`}>
                                            <button onClick={()=>handleRemoveBidcar(bidCarList.id)}>
                                                <ImCross />
                                            </button>
                                        </th>
                                    </tr>)}
                                </tbody>
                            </table>
                        </div>
                    </div> : <div>
                        <h3 className='text-2xl capitalize mb-4'>No favorites yet</h3>
                        <p>
                            Click the heart icon on any item to add it to your favorites.
                        </p>
                    </div>
                }

            </div>
            <hr />
            <div className="bid-total-container">
                <h3 className='text-2xl capitalize pt-10 px-8'>Total Amount: {bidCarLists.reduce((sum, car) => sum + car.currentBid, 0)}</h3>
            </div>
        </div>
    );
};

export default BidAmount;