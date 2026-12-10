export interface Props {
  image?: string;
  text?: string;
  subtext?: string;
  link?: string;
  button_text?: string;
  target?: string;
}

export function Card(props: Props) {
  if (props.target == "tab") {
    props.target = "_blank";
  }
  if (props.button_text == undefined) {
    props.button_text = "Visit";
  }
  return (
    <div className="m-2 card bg-base-300 shadow-sm flex max-h-100 max-w-80">
      <figure>
        <img class="p-2 object-contain rounded-4xl" src={props.image} />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{props.text}</h2>
        <p>{props.subtext}</p>
        <div className="card-actions justify-end">
          <a
            class="btn"
            target={props.target}
            href={props.link}
            f-partial={props.link}
          >
            {props.button_text}
          </a>
        </div>
      </div>
    </div>
  );
}
