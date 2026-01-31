import Alert from 'react-bootstrap/Alert';

export const HiddenDiv = ({ texto }) => {
  return (
    <div>
      <Alert key="info" variant='info'>{texto}</Alert>
    </div>
  );
};
