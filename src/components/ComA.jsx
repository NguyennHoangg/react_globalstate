import { useRecoilValue } from "recoil";
import counterAtom from "../states/CounterAtom";

export function ComA(){
    var value = useRecoilValue (counterAtom);
    return(
        <div>
            ComA: {value}
        </div>
    )
}