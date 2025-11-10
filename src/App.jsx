import "./App.css";
import coin from "/public/coin.png";
import coin2 from "/public/coin2.png";
import bear from "/public/bear.png";
import thunder from "/public/thunder.png";
import image1 from "/public/1.svg";
import image2 from "/public/2.svg";
import image3 from "/public/3.svg";
import image4 from "/public/4.png";
import image5 from "/public/5.png";
import image6 from "/public/6.png";
import image7 from "/public/7.png";
import image8 from "/public/8.png";
import image9 from "/public/9.png";
import { useState } from "react";
function App() {
  const [tap, setTap] = useState(1);
  const [level, setLevel] = useState(1);
  const [profit, setProfit] = useState(15);
  const [allCoin, setAllCoin] = useState(5);
  const [booster, setBooster] = useState(2500);
  const [limit, setLimit] = useState(booster);
  const [modal1, setModal1] = useState(false);
  const [modal2, setModal2] = useState(false);

  function setCoinPlus() {
    setAllCoin(allCoin + tap);
    setLimit(limit - tap);
  }

  function openModal1() {
    setModal1(true);
  }

  function closeModal1() {
    setModal1(false);
  }
  function openModal2() {
    setModal2(true);
  }

  function closeModal2() {
    setModal2(false);
  }

  return (
    <div className="wrapper-hamster">
      <h2 className="text-hamster">Hamster Kombat</h2>
      <div className="components-hamster">
        <div onClick={openModal1}>
          <p className="coin1">Earn per tap</p>
          <p>
            <img src={coin} alt="" />+{tap}
          </p>
        </div>
        <div>
          <p className="coin2">Coins to level up</p>
          <p>{level} M</p>
        </div>
        <div>
          <p className="coin3">Profit per minut</p>
          <p>
            <img src={coin} alt="" />+{profit}
          </p>
        </div>
      </div>
      {modal1 && (
        <div className="modal1">
          <div className="delete">
            <span onClick={closeModal1}>X</span>
          </div>
          <div className="cards">
            <div className="card">
              <div className="card-left">
                <p>lvl 1</p>
                <p>+2</p>
                <img src={coin} alt="" />
              </div>
              <card className="right">
                <p>-1000</p>
                <img src={coin} alt="" />
              </card>
            </div>
            <div className="card">
              <div className="card-left">
                <p>lvl 2</p>
                <p>+3</p>
                <img src={coin} alt="" />
              </div>
              <card className="right">
                <p>-2500</p>
                <img src={coin} alt="" />
              </card>
            </div>
            <div className="card">
              <div className="card-left">
                <p>lvl 3</p>
                <p>+4</p>
                <img src={coin} alt="" />
              </div>
              <card className="right">
                <p>-3000</p>
                <img src={coin} alt="" />
              </card>
            </div>
          </div>
        </div>
      )}
      <div className="all-coins">
        <img src={coin2} alt="" />
        <p>{allCoin}</p>
      </div>
      <div className="bear-coin-block">
        <button onClick={setCoinPlus} className="bear-coin">
          <img src={bear} alt="" />
        </button>
      </div>
      <div className="thunder-block">
        <div className="left">
          <img src={thunder} alt="" />
          <p>
            {limit}/{booster}
          </p>
        </div>
        <div className="right">
          <button>Boost</button>
        </div>
      </div>
      <div className="hamster-type">
        <div className="type">
          <img src={image1} alt="" />
          <p>Exchange</p>
        </div>
        <div onClick={openModal2} className="type">
          <img src={image2} alt="" />
          <p>Mine</p>
        </div>
        <div className="type">
          <img src={image3} alt="" />
          <p>Friends</p>
        </div>
        <div className="type">
          <img src={image4} alt="" />
          <p>Earn</p>
        </div>
        <div className="type">
          <img src={image5} alt="" />
          <p>Airdrop</p>
        </div>
      </div>
      {modal2 && (
        <div className="div12">
          <button onClick={closeModal2}>
            <img src={image9} alt="" />
          </button>
          <div className="div7">
            <div className="div-child">
              <img src={image6} alt="" />
              <div className="texts">
                <p>Тоp 10 cmc pairs</p>
                <b>Profit per hour</b>
                <p>
                  <img src={coin} alt="" /> 120
                </p>
              </div>
            </div>
            <div className="div-child2">
              <p className="lvl">lvl 1</p>
              <div className="img-child">
                <img src={coin} alt="" />
                <p>192</p>
              </div>
            </div>
          </div>
          <div className="div7">
            <div className="div-child">
              <img src={image7} alt="" />
              <div className="texts">
                <p>Mene coins</p>
                <b>Profit per hour</b>
                <p>
                  <img src={coin} alt="" />
                  376
                </p>
              </div>
            </div>
            <div className="div-child2">
              <p className="lvl">lvl 1</p>
              <div className="img-child">
                <img src={coin} alt="" />
                <p>2.3K</p>
              </div>
            </div>
          </div>
          <div className="div7">
            <div className="div-child">
              <img src={image8} alt="" />
              <div className="texts">
                <p>Margin trading x10</p>
                <b>Profit per hour</b>
                <p>
                  <img src={coin} alt="" />
                  997
                </p>
              </div>
            </div>
            <div className="div-child2">
              <p className="lvl">lvl 1</p>
              <div className="img-child">
                <img src={coin} alt="" />

                <p>11.2K</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
