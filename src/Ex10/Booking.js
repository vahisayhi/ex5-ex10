

export default function Booking() {
    return (
        <div>
            <h2 className="text-center text-white mt-5">Book Your Table</h2>
            <div className="container mt-5">
                <div className="row">
                    <div className="col-md-4">
                        <h5 className="text-center text-white">Your Name *</h5>
                        <input type="text" className="form-control " />
                    </div>
                    <div className="col-md-4">
                        <h5 className="text-center text-white">Date *</h5>
                        <input type="date" className="form-control " />
                    </div>
                    <div className="col-md-4">
                        <h5 className="text-center text-white">Select a service *</h5>
                        <select className="form-select">
                            <option value="">Select a service</option>
                            <option value="dine-in">Dine In</option>
                            <option value="takeaway">Takeaway</option>
                            <option value="delivery">Delivery</option>
                        </select>
                    </div>

                    <div className="col-12 mt-3">   
                        <label className="message-label">Please share your message</label>
                        <textarea
                            className="form-control"
                            rows="4"
                            placeholder="Write your message..."
                        ></textarea>
                    </div>

                    <div className="text-center mt-3">
                        <button className="btn btn-warning">
                            Send Message
                        </button>
                    </div>
                </div>


            </div>
        </div>




    )
}