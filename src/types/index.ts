import { object, string, number, boolean, type InferOutput, array } from "valibot";


export const DraftProductSquema = object({
    name: string(),
    price: number()
})

export const ProductSquema = object({
    id: number(),
    name: string(),
    price: number(),
    availability: boolean()
})
export const ProductsSquema = array(ProductSquema)
export type Product = InferOutput<typeof ProductSquema>