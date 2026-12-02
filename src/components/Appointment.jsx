function Appointment() {
    return(
        <div className="appointment">
            <div className="appointment-header">
                <h3>Recent Appointments</h3>
                <p>Latest schuduled visits</p>
            </div>

            <div className="appointment-item">
                <div className="hewan">
                    <span>🐶</span>
                    <div className="nama-hewan">
                        <h4>Max</h4>
                        <p>Owner: John Smith</p>
                    </div>
                </div>
                
                <span>09:00 AM</span>
            </div>
            <div className="appointment-item">
                <div className="hewan">
                    <span>🐱 </span>
                    <div>
                        <h4>Luna</h4>
                        <p>Owner: Sarah Lee</p>
                    </div>
                </div>

                <span>10:30 AM</span>
            </div>
            <div className="appointment-item">
                <div className="hewan">
                    <span>🐰</span>
                    <div>
                        <h4> Coco</h4>
                        <p>Owner: Michael</p>
                    </div>
                </div>

                <span>01:00 PM</span>
            </div>
        </div>
    );
}

export default Appointment