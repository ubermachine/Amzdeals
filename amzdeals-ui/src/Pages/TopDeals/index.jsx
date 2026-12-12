import Button from '@mui/material/Button'
import React from 'react'
import { useEffect } from 'react'
import ProductTile from '../../Components/ProductTile'
import BounceLoader from "react-spinners/BounceLoader";

export default function TopDeals() {
  
  const [category, setCategory] = React.useState("");
  const [popularity, setPopularity] = React.useState("");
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

      console.log(`https://localhost:8000//api/top-deals?${params}`)

      await fetch(`https://localhost:8000/api/top-deals?${params}`, {
        method: 'GET'
      })
        .then(response => response.json())
        .then(json => setData(json))
        .catch(error => console.error(error));

      setLoading(false);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  }}, [category, popularity]);

  return (
    <>
      <div className="container dealListing">
        <div className="row mt-4">
          <span class="intro-span px-0">THE DEALWISE SHORTLIST</span>
          <h3 className="deal-finder-head px-0 mt-2">Top deals. Less searching.</h3>
          <span className="ml-30 px-0">Explore curated offers, choose your category, and find a price that fits.</span>
        </div>
        <div className="row mt-4 deal-params">
          <div className="mt-2 mb-4">
            <div class="category-pill-bar" id="category-pill-bar">
              <Button class="category-pill active" data-node="1375424031" data-name="Laptops">💻 Laptops</Button>
              <Button class="category-pill" data-node="1805560031" data-name="Smartphones">📱 Smartphones</Button>
              <Button class="category-pill" data-node="29561348031" data-name="Headphones &amp; Earbuds">🎧 Headphones &amp; Earbuds</Button>
              <Button class="category-pill" data-node="11599648031" data-name="Smartwatches">⌚ Smartwatches</Button>
              <Button class="category-pill" data-node="1983518031" data-name="Shoes &amp; Sneakers">👟 Shoes &amp; Sneakers</Button>
              <Button class="category-pill" data-node="1350387031" data-name="Watches">⌚ Watches</Button>
              <Button class="category-pill" data-node="2917436031" data-name="Luggage &amp; Backpacks">🎒 Luggage &amp; Backpacks</Button>
              <Button class="category-pill" data-node="1374298031" data-name="Perfumes &amp; Fragrances">🌸 Perfumes &amp; Fragrances</Button>
              <Button class="category-pill" data-node="4951860031" data-name="Kitchen Appliances">🍳 Kitchen Appliances</Button>
              <Button class="category-pill" data-node="5925789031" data-name="Cookware &amp; Dining">🍽️ Cookware &amp; Dining</Button>
              <Button class="category-pill" data-node="1375425031" data-name="Monitors">🖥️ Monitors</Button>
              <Button class="category-pill" data-node="1375458031" data-name="Tablets &amp; iPads">📱 Tablets &amp; iPads</Button>
              <Button class="category-pill" data-node="1389375031" data-name="TVs &amp; Projectors">📺 TVs &amp; Projectors</Button>
              <Button class="category-pill" data-node="1375393031" data-name="Storage &amp; SSDs">💾 Storage &amp; SSDs</Button>
              <Button class="category-pill" data-node="1380441031" data-name="Furniture">🛋️ Furniture</Button>
              <Button class="category-pill" data-node="1968024031" data-name="Men's Clothing">👕 Men's Clothing</Button>
              <Button class="category-pill" data-node="1953602031" data-name="Women's Clothing">👗 Women's Clothing</Button>
              <Button class="category-pill" data-node="1953111031" data-name="Baby Care &amp; Toys">👶 Baby Care &amp; Toys</Button>
            </div>
          </div>
          <hr />
          <div className="sort-wrapper">
            <span className="sort-text">Sort by:</span>
            <div class="sort-pills" id="sort-pills">
                <button type="button" class="sort-pill active" data-sort="popularity">🔥 Best Sellers</button>
                <button type="button" class="sort-pill" data-sort="deal_score">🏆 Deal Score</button>
                <button type="button" class="sort-pill" data-sort="discount">💰 Highest Discount</button>
                <button type="button" class="sort-pill" data-sort="reviews">⭐ Most Reviewed</button>
            </div>
          </div>
          <div class="price-wrapper mt-4">
              <span class="sort-text">Budget:</span>
              <div class="price-pills" id="price-pills">
                  <button type="button" class="price-pill active" data-min="0" data-max="Infinity">All Prices</button>
                  <button type="button" class="price-pill" data-min="0" data-max="1000">Under ₹1K</button>
                  <button type="button" class="price-pill" data-min="1000" data-max="5000">₹1K – ₹5K</button>
                  <button type="button" class="price-pill" data-min="5000" data-max="20000">₹5K – ₹20K</button>
                  <button type="button" class="price-pill" data-min="20000" data-max="Infinity">Above ₹20K</button>
              </div>
          </div>
        </div>
        <div className="row mt-4" id="deal-listing">
          <h2 className="deal-header">Best selling deals</h2>
        </div>
        {loading && <BounceLoader size={50} className="bounce-loader" color='#237a50'/>}
              {!loading && data && data.products.map(p =>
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
    </>
  )
}
