import React, { memo } from "react";

// function ChildComponent() {
//     console.log("child Component");
//   return (
//     <div>ChildComponent</div>
//   )
// }

// export default ChildComponent

const ChildComponent = memo(function (props){
    console.log(props);
  return <div>ChildComponent</div>;
});

export default ChildComponent;
