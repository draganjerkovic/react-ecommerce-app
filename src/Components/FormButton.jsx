import react from "react";
import "../css/formButton.css";

function FormButton(props) {
  return (
    <button
      disabled={props.isFormValide || props.loading}
      className="form-button "
      type="submit"
      onClick={props.click}
    >
      {props.loading ? "Processing..." : props.text}
    </button>
  );
}

export default FormButton;
