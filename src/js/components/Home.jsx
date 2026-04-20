import React from "react";
import ReactDOM from "react-dom/client";
import SecondsCounter from "./secondsCounter";

let contador = 0;

setInterval(() => {
    contador++;
    console.log(contador);

    ReactDOM.createRoot(document.getElementById('root')).render(
        <React.StrictMode>
            <SecondsCounter seconds={contador} />
        </React.StrictMode>
    );

}, 1000);

const Home = () => {
    return (
        <SecondsCounter seconds={contador} />
    );
};

export default Home;