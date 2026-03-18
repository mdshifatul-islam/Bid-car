import React, { Suspense, useState } from 'react';
import BidTable from '../BidTable/BidTable';
import BidAmount from '../BidAmount/BidAmount';
import './BidBody.css'

const BidBody = () => {

    const CarListsPromise = fetch('Car.json').then(res => res.json())

    const [bidCarLists, setBidCardLists] = useState([])

    const handleBidCardLists = (carList)=> {
        const newBidCarLists = [...bidCarLists , carList]
        setBidCardLists(newBidCarLists)

    }

    const handleRemoveBidcar = (id)=>{
        const newBidCar = bidCarLists.filter(bidCarList => bidCarList.id !== id)
        setBidCardLists(newBidCar)
    }

    return (
        <div className='bid-section'>
            <div className="bid-container container">
                <h2 className='text-4xl'><span className='text-red-700'>Active</span> Auctions</h2>
                <p>Discover and bid on extraordinary cars</p>
                <div className="grid grid-cols-3 gap-16">
                    <div className="col-span-2">
                        <Suspense fallback="Wait for the amazing cars...">
                        <BidTable CarListsPromise={CarListsPromise} handleBidCardLists={handleBidCardLists} bidCarLists={bidCarLists}></BidTable>
                        </Suspense>
                    </div>
                    <div>
                        <BidAmount bidCarLists={bidCarLists} handleRemoveBidcar={handleRemoveBidcar}></BidAmount>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BidBody;