import React, { useEffect, useState } from "react";
import { BsGridFill, BsChevronRight } from "react-icons/bs";
import { ImList } from "react-icons/im";
import { Link, useParams } from "react-router-dom";
import Service from "../components/Service";
import { phones } from "../constants/index";
import { Helmet } from 'react-helmet-async'

const Brand = ({ itemsPerPageFromBanner }) => {
  const [gridViewActive, setGridViewActive] = useState(true);
  const [listViewActive, setListViewActive] = useState(false);
  const { brandName } = useParams();
  const filteredPhones = phones.filter(phone => phone.brand === brandName);
  const [noProductsFound, setNoProductsFound] = useState(false);

  useEffect(() => {
    const gridView = document.querySelector(".gridView");
    const listView = document.querySelector(".listView");

    gridView.addEventListener("click", () => {
      setListViewActive(false);
      setGridViewActive(true);
    });
    listView.addEventListener("click", () => {
      setGridViewActive(false);
      setListViewActive(true);
    });

    // Check if filteredPhones array is empty and set noProductsFound state accordingly
    if (filteredPhones.length === 0) {
      setNoProductsFound(true);
    } else {
      setNoProductsFound(false);
    }
  }, [gridViewActive, listViewActive, filteredPhones]);

  return (
    <>
      <Helmet>
        <title>{brandName} - OmniContact Phone Store</title>
      </Helmet>
      <div className="bg-white">
        <div className="container py-5">
          <div className="row">
            <div className="col-lg-2 mb-4">
              <h4>Shop by Brand</h4>
              <ul className="brand-list">
                <li>
                  <Link className="brand-name" to="/brand/Samsung">
                    <BsChevronRight /> Samsung
                  </Link>
                </li>
                <li>
                  <Link className="brand-name" to="/brand/X-Tigi">
                    <BsChevronRight /> X-Tigi
                  </Link>
                </li>
                <li>
                  <Link className="brand-name" to="/brand/Itel">
                    <BsChevronRight /> Itel
                  </Link>
                </li>
                <li>
                  <Link className="brand-name" to="/brand/Nokia">
                    <BsChevronRight /> Nokia
                  </Link>
                </li>
                <li>
                  <Link className="brand-name" to="/brand/Honor">
                    <BsChevronRight /> Honor
                  </Link>
                </li>
                <li>
                  <Link className="brand-name" to="/brand/Redmi">
                    <BsChevronRight /> Redmi
                  </Link>
                </li>
              </ul>
            </div>
            <div className="col-lg-10 omni-grey">
              <div className="w-100 d-flex align-items-center justify-content-between">
                {/* Left Part */}
                <div className="d-flex align-items-center gap-4">
                  <span
                    className={`${
                      gridViewActive ? "grid-active" : ""
                    } w-8 h-8 text-lg d-flex align-items-center justify-content-center cursor-pointer gridView`}
                  >
                    <BsGridFill />
                  </span>
                  <span
                    className={`${
                      listViewActive ? "list-active" : ""
                    } w-8 h-8 text-base d-flex align-items-center justify-content-center cursor-pointer listView`}
                  >
                    <ImList />
                  </span>
                </div>
                {/* Right Part */}
                <div className="d-flex align-items-center gap-2 p-2">
                  {/* <div className="d-flex align-items-center gap-2 text-base text-[#767676] position-relative">
                    <label className="d-block">Sort by:</label>
                    <select id="countries" className="sort-cat">
                      <option value="Brand">Brand</option>
                      <option value="Best Sellers">Best Sellers</option>
                      <option value="New Arrival">New Arrival</option>
                      <option value="Featured">Featured</option>
                    </select>
                  </div> */}
                  <div className="d-flex align-items-center gap-2">
                    <label className="d-block">Show:</label>
                    <select
                      onChange={(e) => itemsPerPageFromBanner(+e.target.value)}
                      id="countries"
                      className="pages-no"
                    >
                      <option value="12">12</option>
                      <option value="24">24</option>
                      <option value="36">36</option>
                      <option value="48">48</option>
                    </select>
                  </div>
                </div>
              </div>

              {noProductsFound ? (
                <div className="text-center">No products found for {brandName}.</div>
              ) : (
                <div className="row">
                  <p>Showing <span style={{fontWeight: 'bold'}}>{filteredPhones.length}</span> result(s) for brand {brandName}.</p>
                  {/* Map through filteredPhones array and render Product component for each phone */}
                  {filteredPhones.map((phone) => (
                    <div key={phone._id} className="col-lg-3 mb-3">
                      <Service phone={phone} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Brand;
