import React, { use, useState } from 'react';
import { FaHeart } from "react-icons/fa";
import './BidTable.css'


const BidTable = ({ CarListsPromise, handleBidCardLists }) => {

    const carLists = use(CarListsPromise)

    const [bidBtnRed, setBidBtnRed] = useState([])

    const handleBidBtnRed = (id) => {
        const allRedBtn = [...bidBtnRed, id]
        setBidBtnRed(allRedBtn)
    }

    return (
        <div>
            <div className="overflow-x-auto">
                <table className="table mt-10">
                    {/* head */}
                    <thead>
                        <tr>
                            <th>Model</th>
                            <th>Bidding Price</th>
                            <th>Time Left</th>
                            <th className='text-center'>Bid Now</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* row 1 */}
                        {carLists.map(carList => <tr key={carList.id}>
                            <td>
                                <div className="flex items-center gap-3">
                                    <div className="avatar">
                                        <div className="mask mask-squircle h-12 w-12">
                                            <img
                                                src={carList.image}
                                                alt={carList.carModel} />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="font-bold">{carList.carModel}</div>
                                        <div className="text-sm opacity-50">{carList.brandName}</div>
                                    </div>
                                </div>
                            </td>
                            <td>
                                Current: {carList.currentBid} BDT
                                <br />
                                <span className="badge badge-ghost badge-sm">Started from: {carList.bidStartingPrice} BDT</span>
                            </td>
                            <td>{carList.timeLeft}</td>
                            <th className={`text-center`}>
                                <button className={`bid-btn btn hover:text-red-700 ${bidBtnRed.includes(carList.id) && "text-red-700 cursor-not-allowed"}`} onClick={() => {handleBidCardLists(carList); handleBidBtnRed(carList.id)}}>
                                    <FaHeart />
                                </button>
                            </th>
                        </tr>)}




                    </tbody>
                    {/* foot */}
                    <tfoot>
                        <tr>
                            <th>Model</th>
                            <th>Bidding Price</th>
                            <th>Time Left</th>
                            <th className='text-center'>Bid Now</th>
                        </tr>
                    </tfoot>
                </table>
            </div>
        </div>
    );
};

export default BidTable;