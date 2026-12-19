import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Home() {
  const [data, setData] = useState([]);
  const nav = useNavigate();

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => setData(res.data));
  }, []);

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <a className="navbar-brand" href="/">
            My Shop
          </a>
        </div>
      </nav>

      <h1>My Shop</h1>

      <div className="container">
        <div className="row">
          {data.map((product, i) => (
            <div
              onClick={() => nav(`/product/${product.id}`)}
              key={i}
              className="col-md-4 mb-4"
            >
              <h2>{product.title}</h2>

              <img
                src={product.image}
                style={{ width: "25%" }}
                alt={product.title}
              />

              <h1 style={{ color: "red" }}>
                {product.price} AZN
              </h1>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Home;