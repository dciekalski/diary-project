const ViewEntryModal = ({ entry, setSelectedEntry }) => {

    return (
        <div>
            <img src={entry.imageUrl} alt='Bild des Tagebucheintrags' />

            <p>{entry.date} </p>
            <h3>
                {entry.title}
            </h3>
            <p>{entry.text}</p>
            <button onClick={() => setSelectedEntry(null)}>Close</button>
        </div>

    );
};
export default ViewEntryModal;