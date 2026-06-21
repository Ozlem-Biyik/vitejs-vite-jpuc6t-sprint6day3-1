import CategoryList from './CategoryList';
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function SideBar() {
  /* ADIM 1: Bir state tanımlayabilirsin */
  /* ADIM 2: kategorileri buradan alıp CategoryList'e yollayabilirsin: https://fakestoreapi.com/products/categories */
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axios
      .get('https://fakestoreapi.com/products/categories')
      .then((response) => {
        setCategories(response.data);
      })
      .catch((err) => {
        console.warn(err);
      });
  }, []);

  return (
    <>
      <div className="side-container">
        <h2>Categories</h2>
        <CategoryList categories={categories} />
      </div>
    </>
  );
}
