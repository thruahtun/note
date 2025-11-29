import { Button, Col, Row, Stack } from "react-bootstrap";
import { useNote } from "./NoteLayout";
import { Link, useNavigate } from "react-router-dom";
import ReactMarkdown from "react-markdown";

type NoteProps = {
    onDelete: (id: string) => void
}

const Note = ({ onDelete }: NoteProps) => {

    const note = useNote();
    const navigate = useNavigate();

    return (  


        <><Row className="mb-4 align-items-center">
            <Col>
                <h1>{note.title}</h1>
                {note.tags.length > 0 && (
                    <div className="d-flex flex-wrap gap-1">
                        {note.tags.map(tag => (
                            <span key={tag.id} className="badge bg-secondary text-truncate">{tag.label}</span>
                        ))}
                    </div>
                )}
            </Col>
            <Col xs="auto">
                <Stack gap={2} direction="horizontal">
                    <Link to={`/${note.id}/edit`}>
                        <Button variant="primary">Edit</Button>
                    </Link>
                    <Button
                        onClick={ () => {
                            onDelete(note.id)
                            navigate("/")
                        } }
                        variant="outline-secondary" >Delete</Button>
                    <Link to="/">
                        <Button variant="outline-secondary">Back</Button>
                    </Link>

                </Stack>
            </Col>
        </Row><ReactMarkdown>{note.markdown}</ReactMarkdown></>

    );
}
 
export default Note;