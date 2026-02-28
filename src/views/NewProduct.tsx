import { Form, Link, redirect, useActionData, type ActionFunctionArgs } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import { addProduct } from "../services/ProductService";
import ProductForm from "../components/ProductForm";

export async function action({request} : ActionFunctionArgs) {
    //console.log(request)
    const data = Object.fromEntries(await request.formData())//Forma de recuperar los valores usando Form con router-dom
    let error = ""
    if(Object.values(data).includes('')) {
        error = "Todos los campos son obligatorios"
    }
    if(error.length) {
        return error
    }
    await addProduct(data)
    return redirect("/")
}

export default function NewProduct() {

    const error = useActionData() as string //Forma en la que se recuperan los returns de la función de action

    return (
        <>
            <div className="flex justify-between">
                <h2 className="text-4xl font-black text-slate-500">Registar producto</h2>
                <Link
                    to="/"
                    className="rounded-md bg-indigo-600 p-3 text-sm font-bold text-white shadow-sm hover:bg-indigo-500"
                >
                    Volver a productos
                </Link>
            </div>

            {error && <ErrorMessage>{error}</ErrorMessage>}

            <Form
                className="mt-10"
                method="POST"
            >

                <ProductForm />
                
                <input
                    type="submit"
                    className="mt-5 w-full bg-indigo-600 p-2 text-white font-bold text-lg cursor-pointer rounded"
                    value="Registrar producto"
                />
            </Form>
        </>
    )
}
