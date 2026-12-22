export default function ItemRow({ name, perBox, count, onChange }) {
  return (
    <li>
      <span className="name">
        <span className="name-text">{name}</span>
        {perBox > 0 && <small className="per-box">(x{perBox})</small>}
      </span>
      <div className="ctrl">
        <button className="minus" aria-label="빼기" onClick={() => onChange(-1)}>−</button>
        <span className={'count' + (count === 0 ? ' zero' : '')}>{count}</span>
        <button className="plus" aria-label="더하기" onClick={() => onChange(1)}>+</button>
      </div>
    </li>
  );
}
