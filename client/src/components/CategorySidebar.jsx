import React from 'react';
import { FaAlignLeft, FaAngleRight, FaMobileScreenButton } from "react-icons/fa6";
import { Link } from 'react-router-dom';

const CategorySidebar = () => {
  const categories = ['Samsung', 'Redmi', 'Nokia', 'Honor', 'X-Tigi', 'Itel'];

  return (
    <div className="sidebar pt-3">
      <h4><FaMobileScreenButton/> Brand</h4>
      <ul className="p-3 side-list">
        {categories.map((category, index) => (
          <li key={index}><FaAngleRight/> <Link>{category}</Link></li>
        ))}
      </ul>
    </div>
  );
};

export default CategorySidebar;
