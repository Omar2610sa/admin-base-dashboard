import { useState } from "react"



export const ActiveStatusCell = ({ isActive }: { isActive: boolean }) => {
    const [isChecked] = useState(isActive)


    return (
        <div className='flex justify-end md:justify-center gap-6 items-center'>


            <div className={` ${isChecked ? "bg-green-700/80" : "bg-red-700/80"} text-white  rounded-2xl`}>
                <div className={`py-1 px-2.5`} >
                    {isChecked ? 'Active' : 'Desactive'}
                </div>
            </div>
        </div>
    )
}


export default ActiveStatusCell