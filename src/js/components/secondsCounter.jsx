import React from "react";

const SecondsCounter = (props) => {

    const secondsString = props.seconds.toString().padStart(6, "0");

    return (
        <div className="formato">
            <div>
                <i className="fa fa-clock"></i>
            </div>

            {secondsString.split("").map((digit, index) => (
                <div key={index}>{digit}</div>
            ))}

        </div>
    );
};

export default SecondsCounter;