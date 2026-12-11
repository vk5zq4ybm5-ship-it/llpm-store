import BagContents from "./BagContents.jsx"

export default function BagDrawer({ dialogRef }) {
  function close() {
    dialogRef.current.close()
  }

  return (
    <dialog
      id="bag-drawer"
      className="bag-drawer"
      ref={dialogRef}
      aria-labelledby="bag-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) close()
      }}
    >
      <div className="bag-panel">
        <div className="bag-heading">
          <h2 id="bag-title">Your bag</h2>
          <button className="text-button" type="button" onClick={close} autoFocus>
            Close
          </button>
        </div>
        <div className="bag-scroll">
          <BagContents onNavigate={close} />
        </div>
      </div>
    </dialog>
  )
}
