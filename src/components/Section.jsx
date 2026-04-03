import Button from './Button.jsx'
import { useState } from 'react';

export default function Section({ children }) {
    const [mode, setMode] = useState('read');

    function changeMode(e) {
        if (mode === 'read') {
            setMode('edit')
            e.target.textContent = 'cancel'
        } else {
            setMode('read')
            e.target.textContent = 'edit'
        }
    }

    return (
        <section style={{ borderStyle: "dotted" }}>
            {children}
            <Button handleClick={changeMode}>edit</Button>
            <Button>submit</Button>
        </section>
    );
}
