import Section from './components/Section.jsx'

function App() {
    const generalInfos = ["Name", "Email", "Phone Number"]
    const educationInfos = ["School Name", "Title of Study", "Date of Study"]
    const practicalInfos = ["Company Name", "Position Title", "Main Responsibilities",
        "Date"]
    return (
        <>
            <h1>Curriculum Vitae</h1>
            <Section header="General Information" infos={generalInfos}></Section>
            <Section header="Educational Experience " infos={educationInfos}></Section>
            <Section header="Practical Experience" infos={practicalInfos}></Section>
        </>
    );

}

export default App
