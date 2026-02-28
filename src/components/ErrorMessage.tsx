import type { PropsWithChildren } from "react";


export default function ErrorMessage({children} : PropsWithChildren) {
  return (
    <div className="my-6 p-3 bg-red-600 text-white uppercase font-bold text-center rounded-lg">
        {children}
    </div>
  )
}
