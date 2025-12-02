interface Props{
    onNext: ()=>void;
    onPrev: ()=>void;
    disableNext:boolean;
    disablePrev:boolean;
}

export default function Pagination({onNext,onPrev,disableNext,disablePrev}:Props){
    return(
        <div style={{display:"flex", gap:"12px", marginTop:"20px"}}>
            <button
                onClick={onPrev}
                disabled={disablePrev}
                style={{ padding: "8px 12px", borderRadius: "6px", cursor: disablePrev ? "not-allowed" : "pointer" }}>
                Previous
            </button>
            <button
                onClick={onNext}
                disabled={disableNext}
                style={{ padding: "8px 12px", borderRadius: "6px", cursor: disableNext ? "not-allowed" : "pointer" }}>
                Next
            </button>
        </div>
    );
}