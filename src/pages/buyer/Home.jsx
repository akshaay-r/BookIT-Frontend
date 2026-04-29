import DashboardLayout from "../../components/DashboardLayout";
import { useEffect, useState } from "react";
import API from "../../api/axios";
import { Grid, Typography } from "@mui/material";
import ProductCard from "../../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    API.get("/products/getProducts").then((res) => setProducts(res.data));
  }, []);

  const menu = [
    { label: "Home", path: "/" },
    { label: "Cart", path: "/cart" },
    { label: "Orders", path: "/orders" },
    { label: "Profile", path: "/profile" },
  ];

  return (
    <DashboardLayout title="Shop" menu={menu}>
      <Typography variant="h5" gutterBottom>
        Products
      </Typography>

      <Grid container spacing={2}>
        {products.map((p) => (
          <Grid item xs={12} sm={6} md={4} key={p._id}>
            <ProductCard product={p} />
          </Grid>
        ))}
      </Grid>
    </DashboardLayout>
  );
}
