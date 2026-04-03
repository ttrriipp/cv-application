import { useState } from 'react';

export default function Info({ label, mode }) {
    const [data, setData] = useState("");

    function handleChange(e) {
        setData(e.target.value);
    }

    return (
        <div style={{ display: "flex" }}>
            <p><b>{label}:</b> </p>
            {mode === 'read' && (<p> {data}</p>)}
            {mode === 'edit' && (
                <input type="text"
                    value={data}
                    onChange={handleChange}
                ></input>)
            }
        </div>
    );
}
