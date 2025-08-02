import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, FastForward, Mic, Moon, MoveDown, MoveUp, Rewind, Search, StepForward, Sun, SunDim, SunIcon, SunMedium, Table2, Volume1, Volume2, VolumeX } from 'lucide-react';
import React from 'react'

const Keyboard = () => {

    const keyboardRows = [

  [
  "esc",
  { label: SunDim, name: "F1" },{ label: Sun, name: "F2" }, { label: Table2, name: "F3" },{ label: Search, name: "F4" },   
  { label: Mic, name: "F5" },{ label: Moon, name: "F6" },{ label: Rewind , name: "F7" },{ label: StepForward, name: "F8" },    
  { label: FastForward, name: "F9" },{ label: VolumeX, name: "F10" },{ label: Volume1, name: "F11" },{ label: Volume2, name: "F12" },
   
],

  
  ["`", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "=", "delete"],

  
  ["tab", "Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "[", "]", "\\"],

  
  ["caps lock", "A", "S", "D", "F", "G", "H", "J", "K", "L", ";", "'", "return"],

 
  ["shift", "Z", "X", "C", "V", "B", "N", "M", ",", ".", "/", "shift"],

  
  ["fn", "control", "option", "command", "space", "command", "option", ]
];

const widthMap = {
  'tab': 'w-38',
  'esc': 'w-38',
  'caps lock': 'w-40',
  'shift': 'w-43',
  'return': 'w-30',
  'delete': 'w-38',
  'backspace': 'w-24',
  'command': 'w-20',
  'option': 'w-16',
  'control': 'w-16',
  'space': 'w-[350px]',
  'fn': 'w-12',
  '←': 'w-6',
  '↑': 'w-6',
  '↓': 'w-6',
  '→': 'w-6'
}

const shiftMap = {
  "1": "!",
  "2": "@",
  "3": "#",
  "4": "$",
  "5": "%",
  "6": "^",
  "7": "&",
  "8": "*",
  "9": "(",
  "0": ")",
  "`": "~",
  "-": "_",
  "=": "+",
  "[": "{",
  "]": "}",
  "\\": "|",
  ";": ":",
  "'": "\"",
  ",": "<",
  ".": ">",
  "/": "?"
}





  return (
    <div className='bg-black relative h-screen flex justify-center items-center'>
      <div className='bg-neutral-700 relative flex flex-col h-[470px] w-auto rounded-2xl '>
        <div className='h-16 top-3 absolute right-1.5 hover:scale-90 hover:shadow-black/100 transition duration-200 cursor-pointer text-xs shadow-[0px_3px_8px_0px_white] shadow-white w-14 bg-black text-center flex justify-center items-center rounded-xl'>
            <div className='absolute  bg-black shadow-xs h-8 w-8  rounded-full right-3 top-4 shadow-white  '>
        </div>
        <div className='flex items-end '>
            <div className=''>

            </div>
        </div>

        </div>
            {
                keyboardRows.map((row,rowindex)=>(
                    <div className='flex  ' key={rowindex} >
                        {
                            row.map((key,keyindex)=>(
                                <div 
                                key={keyindex}
                                className={`h-16 hover:scale-90 hover:shadow-black/100 gap-3 transition duration-200 cursor-pointer text-xs shadow-[0px_3px_8px_0px_white] shadow-white w-14 bg-black text-center flex flex-col justify-center items-center text-white ml-1.5 mr-1 mt-3 rounded-xl
                                ${ typeof key === "string" ?  
                                    (widthMap[key] || (key.length>1 ? 'w-16' : 'w-14' ))
                                    : (widthMap[key.name] || "w-14" )    }`}
                                    >
                                <span className='leading-none  '>
                                    {typeof key === "object" ? <key.label size={12}/>  : shiftMap[key] || ''}
                                </span>
                                <span>
                                    {typeof key === "object" ? key.name  : key}
                                </span>
                                    
                                </div>

                            ))
                        }
                    </div>
                ))}
                <div className='flex mt-[390px] absolute right-1  '>
            <div className={`h-8 ${widthMap["←"]}
            hover:scale-90 hover:shadow-black/100 transition duration-200 cursor-pointer shadow-[0px_3px_8px_0px_white] shadow-white
            bg-black h-8 w-14 text-white mt-9 flex items-center justify-center text-xs rounded-xl mb-1`}>
                <ChevronLeft/>
            </div>
            <div className='flex flex-col justify-center items-center'>
                <div className={`h-8 ${widthMap["↑"]}
                hover:scale-90 hover:shadow-black/100 transition duration-200 cursor-pointer shadow-[0px_3px_8px_0px_white] shadow-white
                bg-black h-8 w-14 text-white flex items-center justify-center text-xs rounded-xl mb-1`}>
                    <ChevronUp/>
                </div>
                <div className={`h-8 ${widthMap["↓"]}
                hover:scale-90 hover:shadow-black/100 transition duration-200 cursor-pointer shadow-[0px_3px_8px_0px_white] shadow-white
                bg-black h-8 w-14 mx-2 text-white flex items-center justify-center text-xs rounded-xl mb-1`}>
                    <ChevronDown/>
                </div>
            </div>
            <div className={`h-8 ${widthMap["→"]}
            hover:scale-90 hover:shadow-black/100 transition duration-200 cursor-pointer shadow-[0px_3px_8px_0px_white] shadow-white
            bg-black h-8 w-14 mt-9 text-white flex items-center justify-center text-xs rounded-xl mb-1`}>
                <ChevronRight/>
            </div>
        </div>
        </div>
      </div>
    
  )
}

export default Keyboard
