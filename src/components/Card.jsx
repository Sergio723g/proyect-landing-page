export function Card({src, title, href, stylee}) {
  return (
      <div className="card col-lg-3 p-2 m-1" style={stylee}>

        <img src={src} className="card-img-top"/>

        <div className="card-body d-flex justify-content-center">
          <h5 className="card-title">{title}</h5>
        </div>

        <div className="d-flex justify-content-center">
          <p className="card-text">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Magnam sed tempora nobis a. Hic, at eligendi laudantium assumenda tenetur qui sequi maiores a rerum? Suscipit eum culpa fugiat incidunt consequatur?</p>
        </div>

          <div className="d-flex justify-content-center">
            <a href={href} className="btn btn-primary ">Find Out More!</a>
          </div>
        
      </div>

  );
}
