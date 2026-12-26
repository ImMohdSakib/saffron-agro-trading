export default function Loader({ show }) {
  return (
    <div
      className={`loader ${show ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}
      role="status"
      aria-label="Loading"
      aria-hidden={!show}
    >
      {show && (
        <>
          <img src="/loader.gif" alt="" className="loader-logo" />
          <div className="loader-track"><span /></div>
        </>
      )}
    </div>
  );
}
