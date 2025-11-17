import { RiDeleteBack2Fill } from "react-icons/ri";
import { TiEdit } from "react-icons/ti";

export default function Notes({ addYourNote, content, setContent, yourNote, handleDelete, handleEdit }) {
    return (
        <>
            <div className="wrapper">
                <div className="notepad">
                    <div className="writeNote">
                        <textarea value={content.note} placeholder="Write a Note..." onChange={(e) => { setContent({ ...content, note: e.target.value }) }}></textarea>
                    </div>
                    <div className="addNote">
                        <div onChange={(e)=>{setContent({...content,color:e.target.value})}}>
                            <input type="color" />
                        </div>
                        <button onClick={addYourNote}>Add Note</button>
                    </div>
                </div>

                <div className="displayNotes">
                    <h2>Your Notes</h2>
                    <div className="Boxes">
                        {yourNote.map((obj) => {
                            return (
                                <p className="noteBox" key={obj.id} style={{ backgroundColor: obj.bgColor }}>
                                    {obj.noteBox}
                                    <span className="delete" onClick={() => handleDelete(obj.id)}><RiDeleteBack2Fill /></span>
                                    <span className="edit" onClick={() => handleEdit(obj.id)}><TiEdit />
                                    </span>
                                </p>
                            )
                        })}
                    </div>
                </div>
            </div>
        </>
    )
}