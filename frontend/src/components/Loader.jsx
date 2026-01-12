import { Spinner } from "@/components/ui/spinner"

function Loader() {
    return (
        <div className="w-screen h-screen  flex justify-center items-center bg-neutral-100">
            <Spinner className="size-5" />
        </div>
    )
}

export default Loader