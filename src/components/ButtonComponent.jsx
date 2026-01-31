import Button from 'react-bootstrap/Button';

export const ButtonComponent = ({titulo, acao}) => {
    return(
        <>
            <Button variant="outline-primary"
            onClick={acao}
            >
                {titulo}
            </Button>
        </>
    )
}