function StudentCard(props) {
  return (
    <div>
      <h2>Name: {props.name}</h2>
      <p>Roll No: {props.rollNo}</p>
      <p>Department: {props.department}</p>
      <p>University: {props.university}</p>
    </div>
  );
}

export default StudentCard;