import { Form, redirect, useFetcher, useNavigate, type ActionFunctionArgs } from "react-router-dom"
import type { Product } from "../types"
import { formatCurrency } from "../utils"
import { deleteProduct } from "../services/ProductService"

type ProductDetailsProps = {
    product: Product
}

export async function action({ params }: ActionFunctionArgs) {
    if (params.id !== undefined) {
        await deleteProduct(+params.id)
        return redirect("/")
    }
}

export default function ProductDetails({ product }: ProductDetailsProps) {
    const fetcher = useFetcher()
    const navigate = useNavigate()
    const isAvailable = product.availability

    return (
        <tr className="border-b ">
            <td className="p-3 text-lg text-gray-800">
                {product.name}
            </td>
            <td className="p-3 text-lg text-gray-800">
                {formatCurrency(product.price)}
            </td>
            <td className="p-3 text-lg text-gray-800">
                <fetcher.Form method="POST">
                    <button type="submit"
                    name="id" //Se le pasa el id del producto ya que es lo que se requiere para cambiar el estado de la disponibilidad y no la disponibilidad en sí
                    value={product.id}
                    className={`${isAvailable ? "text-black" : "text-red-600"} rounded-lg p-2 text-xs uppercase font-bold w-full border border-black hover:cursor-pointer` }>
                        {isAvailable ? "Disponible" : "No disponible"}
                    </button>
                </fetcher.Form>
            </td>
            <td className="p-3 text-lg text-gray-800 ">
                <div className="flex gap-4 items-center">
                    <button onClick={() => navigate(`/productos/${product.id}/editar`)}
                        className="bg-indigo-600 w-full text-white rounded-lg p-2 uppercase text-center text-xs font-bold hover:bg-indigo-500">
                        Editar
                    </button>

                    <Form className="w-full"
                        method="POST"
                        onSubmit={event => {
                            if(!confirm("¿Eliminar producto?")) {
                                 event.preventDefault()
                            }
                        }}
                        action={`productos/${product.id}/eliminar`}>
                        <input type="submit" value="Eliminar"
                            className="bg-red-600 w-full text-white rounded-lg p-2 uppercase text-center text-xs font-bold hover:bg-red-500" />
                    </Form>
                </div>
            </td>
        </tr>
    )
}
