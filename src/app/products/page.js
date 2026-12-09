import CategoryTabs from "@/components/products/CategoryTabs";
import products from "@/data/products";
// import heroImg from "@/assets/icons/antibiotic 1 (9).png"; // tablet hand image


export default function ProductsPage() {
    return (
        <main>
            <section className="flex bg-[#F6FBFF] pt-10 mx-auto w-full">

                <h2 className="text-3xl font-bold text-white bg-orange-500 border-2 rounded-2xl p-3 mx-auto">Product List</h2>

            </section>

            <CategoryTabs products={products} />
        </main>
    );
}
