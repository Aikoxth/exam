export async function getStaticPaths() {
  const res = await fetch("https://fakestoreapi.com/products");
  const products = await res.json();
  const paths = products.map((p) => ({ params: { id: String(p.id) } }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const res = await fetch(`https://fakestoreapi.com/products/${params.id}`);
  const product = await res.json();
  return { props: { product } };
}

export default function ProductPage({ product }) {
  return (
    <div style={{ padding: 20 }}>
      <img src={product.image} width={200} />
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <p>
        <b>${product.price}</b>
      </p>
    </div>
  );
}
