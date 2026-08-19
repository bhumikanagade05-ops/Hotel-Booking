function ButtonOnClick() {

  function handleClick() {
    alert("🎉 Button Clicked Successfully!");
  }

  return (
    <div>
      <h1>My Button OnClick Program</h1>

      <button onClick={handleClick}>
        Click Me 🚀
      </button>
    </div>
  );
}

export default ButtonOnClick;