import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function Product() {
  const { id } = useParams();

  const [detail, setDetail] = useState(null);

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => setDetail(res.data));
  }, [id]);

  return (
    <div className="container">
      <h1>ASPA</h1>

      {detail && (
        <div>
          <h2>{detail.title}</h2>

          <h2>{detail.category}</h2>

          <img
            src={detail.image}
            style={{ width: "25%" }}
            alt={detail.title}
          />

          <p>Product rating: {detail.rating.rate}</p>

          <p>Product count: {detail.rating.count}</p>

          <h2>{detail.description}</h2>

          <h1>Price: {detail.price} AZN</h1>
        </div>
      )}
    </div>
  );
}

export default Product;