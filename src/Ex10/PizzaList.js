import pizzas from "./data";
import PizzaCard from "./PizzaCard";
export default function PizzaList() {
    return (
        <div className="container mt-5">
            <h2 className="text-center text-white" > Our Menu </h2>
            <div className="row mt-5">

                {pizzas.map((pizza) => (
                    <div className="col-md-3 mb-4" key={pizza.id}>
                        <PizzaCard pizza={pizza} />
                    </div>
                ))}


            </div>
        </div>

    )
}