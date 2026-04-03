import Button from './Button.jsx'
import Info from './Info.jsx'
import { useState } from 'react';

export default function Section({ header, infos }) {
    const [mode, setMode] = useState('read');

    function changeMode(e) {
        if (mode === 'read') {
            setMode('edit')
            e.target.textContent = 'submit'
        } else {
            setMode('read')
            e.target.textContent = 'edit'
        }
    }

    return (
        <section style={{ borderStyle: "dotted" }}>
            <h3>{header}</h3>
            {infos.map((info) => {
                return <Info key={info} label={info} mode={mode}></Info>;
            })}
            <Button handleClick={changeMode}>edit</Button>
        </section>
    );
}
