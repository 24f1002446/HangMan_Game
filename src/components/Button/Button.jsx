// import getButtonStyling from "./getButtonStyleType";

// function Button({ text, buttonType ,styleType ,onClickHandler }) {
//   return (
//     <button
//       type={buttonType}
//       onClick={onClickHandler}

//       className={`px-4 py-2 ${getButtonStyling(styleType)} text-white rounded-md transition-all`}
//     >
//       {text}
//     </button>
//   );
// }

// export default Button;

import getButtonStyling from "./getButtonStyleType";


function Button({ buttonType = "button", text, styleType, onClickHandler }) {


    return (
        <button 
            type={buttonType}
            onClick={onClickHandler}
            className={`px-4 py-2 ${getButtonStyling(styleType)}  text-white  rounded-md transition-all`}
        >
            {text}
        </button>
        
    );

}

export default Button;







// function Button() {
//   return (
//     <>            
//         <button
//         className="px-4 py-2 text-white transition-all bg-blue-500 border border-blue-700 rounded-md hover:bg-blue-700 hover:border-bliue-900">
//             Click me!
//         </button>
    
//     </>
//   );
// }

// export default Button;

/* <></>////react fragment */
// another way <React.Fragment>
