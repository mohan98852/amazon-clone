const productGroups = [
  {
    title: "Men's wear",
    products: [
      {
        product: "shirt",
        color: "white",
        image: "https://m.media-amazon.com/images/I/51inUyV2tdL._AC_UL480_FMwebp_QL65_.jpg",
        price: "₹1100",
        mrp: "₹1600",
        discount: "25% off",
        size: "Medium"
      },
      {
        product: "Pants",
        color: "black",
        image: "https://m.media-amazon.com/images/I/61WE9oQTXrL._AC_UL480_FMwebp_QL65_.jpg",
        price: "₹1800",
        mrp: "₹2600",
        discount: "30% off",
        size: "Medium"
      },
      {
        product: "Blazer",
        color: "red",
        image: "https://m.media-amazon.com/images/I/41sDIr2MAiL._AC_UL480_FMwebp_QL65_.jpg",
        price: "₹2300",
        mrp: "₹3000",
        discount: "20% off",
        size: "Medium"
      },
      {
        product: "T-shirt",
        color: "yellow",
        image: "https://m.media-amazon.com/images/I/81YDjnHZcKL._AC_UL480_FMwebp_QL65_.jpg",
        price: "₹750",
        mrp: "₹1000",
        discount: "26% off",
        size: "Medium"
      }
    ]
  },
  {
    title: "Women's wear",
    products: [
      {
        product: "Shirt",
        color: "blue",
        image: "https://m.media-amazon.com/images/I/71YnjSgRT+L._AC_UL480_FMwebp_QL65_.jpg",
        price: "₹1100",
        mrp: "₹1600",
        discount: "25% off",
        size: "Medium"
      },
      {
        product: "Pants",
        color: "black",
        image: "https://m.media-amazon.com/images/I/61wvC1+w57L._AC_UL480_FMwebp_QL65_.jpg",
        price: "₹1800",
        mrp: "₹2600",
        discount: "30% off",
        size: "Medium"
      },
      {
        product: "Saree",
        color: "red",
        image: "https://m.media-amazon.com/images/I/51VB9BxibxL._AC_UL480_FMwebp_QL65_.jpg",
        price: "₹2300",
        mrp: "₹3000",
        discount: "20% off",
        size: "Medium"
      },
      {
        product: "Kurta",
        color: "yellow",
        image: "https://m.media-amazon.com/images/I/71mX4WATh-L._AC_UL480_FMwebp_QL65_.jpg",
        price: "₹750",
        mrp: "₹1000",
        discount: "26% off",
        size: "Medium"
      }
    ]
  },
  {
    title: "Kid's wear",
    products: [
      {
        product: "Shirt",
        color: "blue",
        image: "https://m.media-amazon.com/images/I/711JcQs-NZL._AC_UL480_FMwebp_QL65_.jpg",
        price: "₹1100",
        mrp: "₹1600",
        discount: "25% off",
        size: "Medium"
      },
      {
        product: "Pants",
        color: "black",
        image: "https://m.media-amazon.com/images/I/61T1lpa9yPL._AC_UL480_FMwebp_QL65_.jpg",
        price: "₹1800",
        mrp: "₹2600",
        discount: "30% off",
        size: "Medium"
      },
      {
        product: "Lungi",
        color: "red",
        image: "https://m.media-amazon.com/images/I/61ng9xoY5aL._AC_UL480_FMwebp_QL65_.jpg",
        price: "₹2300",
        mrp: "₹3000",
        discount: "20% off",
        size: "Medium"
      },
      {
        product: "T-shirt",
        color: "yellow",
        image: "https://m.media-amazon.com/images/I/8185YiWCSyL._AC_UL480_FMwebp_QL65_.jpg",
        price: "₹750",
        mrp: "₹1000",
        discount: "26% off",
        size: "Medium"
      }
    ]
  },
  {
    title: "Festival Wear",
    products: [
      {
        product: "Shirt",
        color: "blue",
        image: "https://m.media-amazon.com/images/I/71YnjSgRT+L._AC_UL480_FMwebp_QL65_.jpg",
        price: "₹1100",
        mrp: "₹1600",
        discount: "25% off",
        size: "Medium"
      },
      {
        product: "Pants",
        color: "black",
        image: "https://m.media-amazon.com/images/I/61wvC1+w57L._AC_UL480_FMwebp_QL65_.jpg",
        price: "₹1800",
        mrp: "₹2600",
        discount: "30% off",
        size: "Medium"
      },
      {
        product: "Saree",
        color: "red",
        image: "https://m.media-amazon.com/images/I/51VB9BxibxL._AC_UL480_FMwebp_QL65_.jpg",
        price: "₹2300",
        mrp: "₹3000",
        discount: "20% off",
        size: "Medium"
      },
      {
        product: "T-shirt",
        color: "yellow",
        image: "https://m.media-amazon.com/images/I/8185YiWCSyL._AC_UL480_FMwebp_QL65_.jpg",
        price: "₹750",
        mrp: "₹1000",
        discount: "26% off",
        size: "Medium"
      }
    ]
  }
];

function renderAllProducts() {
  const listMapping = {
    "Men's wear": "product-list1",
    "Women's wear": "product-list2",
    "Kid's wear": "product-list3",
    "Festival Wear": "product-list4"
  };

  productGroups.forEach(group => {
    const listId = listMapping[group.title];
    const container = document.getElementById(listId);

    if (!container) return;

    group.products.forEach(product => {
      const item = document.createElement("div");
      item.className = "product";
      item.innerHTML = `
        <img src="${product.image}" alt="${product.product}">
        <p><strong>${product.product}</strong></p>
        <p class="price">${product.price} <span class="mrp">${product.mrp}</span></p>
        <p class="discount">${product.discount}</p>
      `;
      container.appendChild(item);
    });
  });
}

window.onload = renderAllProducts;
