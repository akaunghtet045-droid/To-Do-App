import tick from "../icon/tick.png"
import nottick from "../icon/not_tick.png"
import deletepng from "../icon/delete.png"


function Todolist({text,id,iscomplete,deleteicon,toggle}) {
  return (

    <div className="flex item-center  my-3 gap-2">

        <div onClick={() => {toggle(id)}}  className="flex flex-1 items-center cursor-pointer ">
            <img src={iscomplete ? tick : nottick} alt="" className="w-7"/>
            <p className={`tex-slate-700 ml-4 text-[17px] ${iscomplete ? "line-through" : ""}`}>{text}</p>
        </div>

        <img onClick={() => {deleteicon(id)}} src={deletepng} alt=""  className="w-6 cursor-pointer"/>

    </div>
  )
}

export default Todolist