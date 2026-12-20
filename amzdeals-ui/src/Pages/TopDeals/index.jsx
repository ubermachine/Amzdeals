import Button from '@mui/material/Button'
import React from 'react'
import { useEffect, useMemo } from 'react'
import ProductTile from '../../Components/ProductTile'
import BounceLoader from "react-spinners/BounceLoader";

export default function TopDeals() {

  const [category, setCategory] = React.useState("1375424031");
  const [popularity, setPopularity] = React.useState("bestsellers");
  const [price, setPrice] = React.useState("");
  const [loading, setLoading] = React.useState("");
  const [data, setData] = React.useState([]);
  
  useEffect(() => {

    async function fetchData() {
      setLoading(true);
      try {
        const params = new URLSearchParams({
          category: category,
          min_discount: 40,
          max_discount: 99,
          sort_by: popularity
        });

        await fetch(`/api/top-deals?${params}`, {
          method: 'GET'
        })
          .then(response => response.json())
          .then(json => setData(json))
          .catch(error => console.error(error));

        setLoading(false);
      } catch (error) {
        console.error("Error fetching users:", error);
      }

    }

    setPrice("");
    fetchData();
  }, [category, popularity]);


  const filteredProducts = useMemo(() => {
    return data?.products?.filter((product) => {
       switch (price) {
        case "0-1000":
          if (product.effective_price >= 1000) return false;
          break;
        case "1000-5000":
          if (product.effective_price < 1000 || product.effective_price >= 5000) return false;
          break;
        case "5000-20000":
          if (product.effective_price < 5000 || product.effective_price >= 20000) return false;
          break;
        case "20000-Infinity":
          if (product.effective_price < 20000) return false;
          break;
        default:
          break;
       }

       return true;
  })}, [data,price]);

  
  return (
    <>
      <div className="container dealListing">
        <div className="row mt-4">
          <span className="intro-span px-0">THE DEALWISE SHORTLIST</span>
          <h3 className="deal-finder-head px-0 mt-2">Top deals. Less searching.</h3>
          <span className="ml-30 px-0">Explore curated offers, choose your category, and find a price that fits.</span>
        </div>
        <div className="row mt-4 deal-params">
          <div className="mt-2 mb-4">
            <div className="category-pill-bar" id="category-pill-bar">
              <Button className={`category-pill ${category === "1375424031" ? "active" : ""
                }`} data-node="1375424031" data-name="Laptops" onClick={() => setCategory("1375424031")}>
                💻 Laptops
              </Button>
              <Button className={`category-pill ${category === "1805560031" ? "active" : ""
                }`} data-node="1805560031" data-name="Smartphones" onClick={() => setCategory("1805560031")}>
                📱 Smartphones
              </Button>
              <Button className={`category-pill ${category === "29561348031" ? "active" : ""
                }`} data-node="29561348031" data-name="Headphones &amp; Earbuds" onClick={() => setCategory("29561348031")}>
                🎧 Headphones &amp; Earbuds
              </Button>
              <Button className={`category-pill ${category === "11599648031" ? "active" : ""
                }`} data-node="11599648031" data-name="Smartwatches" onClick={() => setCategory("11599648031")}>
                ⌚ Smartwatches
              </Button>
              <Button className={`category-pill ${category === "1983518031" ? "active" : ""
                }`} data-node="1983518031" data-name="Shoes &amp; Sneakers" onClick={() => setCategory("1983518031")}>
                🏃 Shoes &amp; Sneakers
              </Button>
              <Button className={`category-pill ${category === "1350387031" ? "active" : ""
                }`} data-node="1350387031" data-name="Watches" onClick={() => setCategory("1350387031")}>
                ⌚ Watches
              </Button>
              <Button className={`category-pill ${category === "2917436031" ? "active" : ""
                }`} data-node="2917436031" data-name="Luggage &amp; Backpacks" onClick={() => setCategory("2917436031")}>
                🎒 Luggage &amp; Backpacks
              </Button>
              <Button className={`category-pill ${category === "1374298031" ? "active" : ""
                }`} data-node="1374298031" data-name="Perfumes &amp; Fragrances" onClick={() => setCategory("1374298031")}>
                🌸 Perfumes &amp; Fragrances
              </Button>
              <Button className={`category-pill ${category === "4951860031" ? "active" : ""
                }`} data-node="4951860031" data-name="Kitchen Appliances" onClick={() => setCategory("4951860031")}>
                🍳 Kitchen Appliances
              </Button>
              <Button className={`category-pill ${category === "5925789031" ? "active" : ""
                }`} data-node="5925789031" data-name="Cookware &amp; Dining" onClick={() => setCategory("5925789031")}>
                🍽️ Cookware &amp; Dining
              </Button>
              <Button className={`category-pill ${category === "1375425031" ? "active" : ""
                }`} data-node="1375425031" data-name="Monitors" onClick={() => setCategory("1375425031")}>
                🖥️ Monitors
              </Button>
              <Button className={`category-pill ${category === "1375458031" ? "active" : ""
                }`} data-node="1375458031" data-name="Tablets &amp; iPads" onClick={() => setCategory("1375458031")}>
                📱 Tablets &amp; iPads
              </Button>
              <Button className={`category-pill ${category === "1389375031" ? "active" : ""
                }`} data-node="1389375031" data-name="TVs &amp; Projectors" onClick={() => setCategory("1389375031")}>
                📺 TVs &amp; Projectors
              </Button>
              <Button className={`category-pill ${category === "1375393031" ? "active" : ""
                }`} data-node="1375393031" data-name="Storage &amp; SSDs" onClick={() => setCategory("1375393031")}>
                💾 Storage &amp; SSDs
              </Button>
              <Button className={`category-pill ${category === "1380441031" ? "active" : ""
                }`} data-node="1380441031" data-name="Furniture" onClick={() => setCategory("1380441031")}>
                🛋️ Furniture
              </Button>
              <Button className={`category-pill ${category === "1968024031" ? "active" : ""
                }`} data-node="1968024031" data-name="Men's Clothing" onClick={() => setCategory("1968024031")}>
                🕵️ Men's Clothing
              </Button>
              <Button className={`category-pill ${category === "1953602031" ? "active" : ""
                }`} data-node="1953602031" data-name="Women's Clothing" onClick={() => setCategory("1953602031")}>
                gown Women's Clothing
              </Button>
              <Button className={`category-pill ${category === "1953111031" ? "active" : ""
                }`} data-node="1953111031" data-name="Baby Care &amp; Toys" onClick={() => setCategory("1953111031")}>
                👶 Baby Care &amp; Toys
              </Button>
            </div>
          </div>
          <hr />
          <div className="sort-wrapper">
            <span className="sort-text">Sort by:</span>
            <div className="sort-pills" id="sort-pills">
              <Button type="button" className={`sort-pill ${popularity === "bestsellers" ? "active" : ""
                }`} data-sort="bestsellers" onClick={() => setPopularity("bestsellers")}>
                🔥 Best Sellers
              </Button>
              <Button type="button" className={`sort-pill ${popularity === "deal_score" ? "active" : ""
                }`} data-sort="deal_score" onClick={() => setPopularity("deal_score")}>
                🏆 Deal Score
              </Button>
              <Button type="button" className={`sort-pill ${popularity === "discount" ? "active" : ""
                }`} data-sort="discount" onClick={() => setPopularity("discount")}>
                💰 Highest Discount
              </Button>
              <Button type="button" className={`sort-pill ${popularity === "reviews" ? "active" : ""
                }`} data-sort="reviews" onClick={() => setPopularity("reviews")}>
                ⭐ Most Reviewed
              </Button>
            </div>
          </div>
          <div className="price-wrapper mt-4">
            <span className="sort-text">Budget:</span>
            <div className="price-pills" id="price-pills">
              <Button type="button" className={`price-pill ${price === "" ? "active" : ""}`} data-min="0" data-max="Infinity" onClick={() => setPrice("")}>
                All Prices
              </Button>
              <Button type="button" className={`price-pill ${price === "0-1000" ? "active" : ""}`} data-min="0" data-max="1000" onClick={() => setPrice("0-1000")}>
                Under ₹1K
              </Button>
              <Button type="button" className={`price-pill ${price === "1000-5000" ? "active" : ""}`} data-min="1000" data-max="5000" onClick={() => setPrice("1000-5000")}>
                ₹1K – ₹5K
              </Button>
              <Button type="button" className={`price-pill ${price === "5000-20000" ? "active" : ""}`} data-min="5000" data-max="20000" onClick={() => setPrice("5000-20000")}>
                ₹5K – ₹20K
              </Button>
              <Button type="button" className={`price-pill ${price === "20000-Infinity" ? "active" : ""}`} data-min="20000" data-max="Infinity" onClick={() => setPrice("20000-Infinity")}>
                Above ₹20K
              </Button>
            </div>
          </div>
        </div>
        <div className="row mt-4" id="deal-listing">
          <h2 className="deal-header">Best selling deals</h2>
        </div>
        <div className="row d-flex align-items-center mt-3 top-deal-items">
          {loading && <BounceLoader size={50} className="bounce-loader" color='#237a50' />}
          {!loading && filteredProducts && filteredProducts?.map(p =>
            <ProductTile
              key={p.asin}
              imageUrl={p.image_url}
              title={p.title}
              rating={p.rating}
              reviewCount={p.review_count}
              effectivePrice={p.effective_price}
              originalPrice={p.original_price}
              effectiveDiscount={p.effective_discount_pct}
              dealScore={p.deal_score}
              productUrl={p.product_url}
            />)}
        </div>
      </div>
    </>
  )
}
