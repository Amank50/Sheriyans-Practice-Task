#Parsing:-
.Parsing browser ka HTML text ko samjhkar useko DOM sturcture banta hai
jab browser ko ko HTML milta hai 

<main>
<h1>Hello</h1>
<main>
browser is HTML ko directly webpage ki tarh nahi samjhta.phela woh HTML ko 
parse kata hai
DOM sturcture esa banta hai

Document -> document -> h1 -> "Hello" 



#Tokenization:-
 ya HTMl ke code ko chhote-chhote meaningful part (tokens) me tod deta hai.
eg:-
<h1> Hello </h1>

h1 = ko start tokens
Hello = Text token
</h1> = End tag token

then ya tokens browser Dom tree banta hai.

#DOM Tree:- 
Browser HTML code ko read karke usko tree structure me conver karta hai .is tree ko 
DOM Tree kehta hai

eg:- Dom structure
<html>
<body>
<h1> Hello Aman <h1>
<p> Wellocome Back </p>
</body>
</html>

then DOM isa tree structure banyega

Document ->  html - > body ->
                       |      
                        _ h1 -> "Hello" 
                       |_ p -> "Wellocome Back"



#CSSOM:- (Css Object Model)

Browser HTML ke liye DOM Tree banata hai, waise hi CSS ko read karke uska object-based structure banata hai, 
jise CSSOM kehte hain.

eg:- body {
    color : "red"
}

browser css ko process karke CSSOM banata hai, jisma rules aur styles ki information hoti 
hai

DOO + CSSOM = Browser ka page ko render karta hai



#Render Tree:-
Render Tree  DOM Tree + CSSOM ki usefull informaion ko cobine karke browser hho 
visual structure banata hai.



#Event Bubbling:-
jab kisi child elemlent par event hota hai, event usek parent elements ki taraf
upar move karta hai.
eg:-
Button ->  div -> body -> document 

isko event Bubbling khta hai

#Event Capturing:-
jab kisi child element par event hota hai to paren tse child ko taraf neeche aata hai 
it means Parent -> to child

eg:-
document -> body -> parent -> button ->


#Event Delegation:-
Event Delegation multiple child element ke liye individually event listner lagana ka
bajeay  unke common parent par ek event listener lagana

eg:-
<div class="todo-list">
    <button class="done">Done</button>
    <button class="done">Done</button>
    <button class="done">Done</button>
</div>

event Delegation-Normaly har button par event listner lagan sa acha event Delegation ka use karn 

todo_list.addEventListener("click", (event) => {

    if (event.target.classList.contains("done")) {
        console.log("Done button clicked");
    }

});


