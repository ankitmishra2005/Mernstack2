import React, { useState, useEffect, useMemo } from "react";
import {
  START_BOARD, cloneBoard, legalMovesForPiece, allLegalMoves, applyMove,
  inCheck, squareName, moveNotation
} from './engine/chess.js';

const GLYPHS={wk:'♔',wq:'♕',wr:'♖',wb:'♗',wn:'♘',wp:'♙',bk:'♚',bq:'♛',br:'♜',bb:'♝',bn:'♞',bp:'♟'};
const initialRights=()=>({w:{K:true,Q:true},b:{K:true,Q:true}});
const fmt=s=>`${Math.floor(s/60).toString().padStart(2,'0')}:${(s%60).toString().padStart(2,'0')}`;

export default function App(){
  const [board,setBoard]=useState(() => START_BOARD());
  const [turn,setTurn]=useState('w');
  const [rights,setRights]=useState(initialRights);
  const [enPassant,setEnPassant]=useState(null);
  const [selected,setSelected]=useState(null);
  const [targets,setTargets]=useState([]);
  const [history,setHistory]=useState([]);
  const [moveLog,setMoveLog]=useState([]);
  const [clocks,setClocks]=useState({w:600,b:600});
  const [running,setRunning]=useState(true);
  const [gameOver,setGameOver]=useState('');
  const [message,setMessage]=useState('White to move. Select a piece to begin.');
  const [promotion,setPromotion]=useState(null);
  const [flipped,setFlipped]=useState(false);

  const checked=inCheck(board,turn);
  const legalForTurn=useMemo(()=>allLegalMoves(board,turn,rights,enPassant),[board,turn,rights,enPassant]);
  useEffect(()=>{
    if(gameOver||!running)return;
    const id=setInterval(()=>{
      setClocks(prev=>{
        const next={...prev,[turn]:Math.max(0,prev[turn]-1)};
        if(next[turn]===0){setGameOver(`${turn==='w'?'Black':'White'} wins on time`);setMessage(`${turn==='w'?'White':'Black'} ran out of time.`);}
        return next;
      });
    },1000);
    return ()=>clearInterval(id);
  },[turn,running,gameOver]);

  useEffect(()=>{
    if(gameOver)return;
    if(legalForTurn.length===0){
      if(checked){const winner=turn==='w'?'Black':'White';setGameOver(`Checkmate — ${winner} wins`);setMessage(`${winner} wins by checkmate.`);}
      else {setGameOver('Draw — Stalemate');setMessage('The game is a draw by stalemate.');}
    } else if(checked) setMessage(`${turn==='w'?'White':'Black'} is in check!`);
    else setMessage(`${turn==='w'?'White':'Black'} to move.`);
  },[legalForTurn.length,checked,turn,gameOver]);

  function chooseSquare(r,c){
    if(gameOver||promotion)return;
    const piece=board[r][c];
    if(selected){
      const move=targets.find(m=>m.to[0]===r&&m.to[1]===c);
      if(move){
        if(move.promotion){setPromotion(move);return;}
        commitMove(move);
        return;
      }
      if(piece?.color===turn){setSelected([r,c]);setTargets(legalMovesForPiece(board,r,c,rights,enPassant));}
      else {setSelected(null);setTargets([]);}
      return;
    }
    if(piece?.color===turn){setSelected([r,c]);setTargets(legalMovesForPiece(board,r,c,rights,enPassant));}
  }
  function commitMove(move,promo='q'){
    const piece=board[move.from[0]][move.from[1]];
    const notation=moveNotation(board,move,rights,enPassant,turn==='w'?'b':'w',promo);
    const result=applyMove(board,move,rights,enPassant,promo);
    setHistory(h=>[...h,{board:cloneBoard(board),turn,rights,enPassant,moveLog,clocks}]);
    setBoard(result.board);setRights(result.rights);setEnPassant(result.enPassant);
    setMoveLog(log=>[...log,{number:Math.floor(log.length/2)+1,side:turn,san:notation,from:squareName(...move.from),to:squareName(...move.to)}]);
    setTurn(t=>t==='w'?'b':'w');setSelected(null);setTargets([]);setPromotion(null);
  }
  function undo(){
    if(!history.length)return;
    const prev=history[history.length-1];
    setBoard(prev.board);setTurn(prev.turn);setRights(prev.rights);setEnPassant(prev.enPassant);
    setMoveLog(prev.moveLog);setClocks(prev.clocks);setHistory(h=>h.slice(0,-1));
    setSelected(null);setTargets([]);setPromotion(null);setGameOver('');setMessage('Last move undone.');
  }
  function reset(){
    setBoard(START_BOARD());setTurn('w');setRights(initialRights());setEnPassant(null);
    setSelected(null);setTargets([]);setHistory([]);setMoveLog([]);setClocks({w:600,b:600});
    setGameOver('');setPromotion(null);setRunning(true);setMessage('White to move. Select a piece to begin.');
  }
  const rows=flipped?[7,6,5,4,3,2,1,0]:[0,1,2,3,4,5,6,7];
  const cols=flipped?[7,6,5,4,3,2,1,0]:[0,1,2,3,4,5,6,7];
  const last=moveLog[moveLog.length-1];
  const movePairs=[];
  for(let i=0;i<moveLog.length;i+=2)movePairs.push({n:Math.floor(i/2)+1,w:moveLog[i]?.san,b:moveLog[i+1]?.san});

  return <div className="app-shell">
    <header className="topbar">
      <a className="logo" href="#"><span className="logo-mark">♞</span><span>THE <b>CHESS</b> CLUB<small>LOCAL PLAY • TWO PLAYERS</small></span></a>
      <div className="top-actions"><span className="offline-pill"><i/> OFFLINE GAME</span><button className="new-game" onClick={reset}>＋ New game</button></div>
    </header>
    <main className="main-content">
      <section className="intro"><div><span className="kicker">THE CLASSIC, REIMAGINED</span><h1>Make your <em>move.</em></h1><p>A quiet battle of strategy. Two players, one board, endless possibilities.</p></div><div className="round-label">EST. 2026 <span>✳</span></div></section>
      <div className="game-grid">
        <section className="board-column">
          <div className={`player-bar ${turn==='b'?'active':''}`}>
            <div className="player-avatar black-avatar">♚</div><div className="player-name"><strong>Black</strong><small>{turn==='b'?'YOUR TURN':'PLAYER 02'}</small></div>
            <div className={`clock ${turn==='b'?'clock-active':''}`}>{fmt(clocks.b)}</div>
          </div>
          <div className="board-frame">
            <div className="chess-board">
              {rows.map((r,ri)=>cols.map((c,ci)=>{
                const piece=board[r][c],isLight=(r+c)%2===0;
                const isSelected=selected?.[0]===r&&selected?.[1]===c;
                const isTarget=targets.some(m=>m.to[0]===r&&m.to[1]===c);
                const isLast=last&&(last.from===squareName(r,c)||last.to===squareName(r,c));
                const isKingCheck=piece?.type==='k'&&piece.color===turn&&checked;
                return <button key={`${r}-${c}`} onClick={()=>chooseSquare(r,c)} className={`square ${isLight?'light':'dark'} ${isSelected?'selected':''} ${isLast?'last-move':''} ${isKingCheck?'in-check':''}`} aria-label={squareName(r,c)}>
                  {ci===0&&<span className="rank-label">{8-r}</span>}
                  {ri===7&&<span className="file-label">{'abcdefgh'[c]}</span>}
                  {piece&&<span className={`piece ${piece.color==='w'?'white-piece':'black-piece'}`}>{GLYPHS[piece.color+piece.type]}</span>}
                  {isTarget&&<span className={board[r][c]?'capture-ring':'move-dot'}/>}
                </button>;
              }))}
            </div>
          </div>
          <div className={`player-bar bottom-player ${turn==='w'?'active':''}`}>
            <div className="player-avatar white-avatar">♔</div><div className="player-name"><strong>White</strong><small>{turn==='w'?'YOUR TURN':'PLAYER 01'}</small></div>
            <div className={`clock ${turn==='w'?'clock-active':''}`}>{fmt(clocks.w)}</div>
          </div>
          <div className="board-tools"><span>♙ &nbsp; {message}</span><div><button onClick={()=>setFlipped(f=>!f)} title="Flip board">↻ Flip</button><button onClick={undo} disabled={!history.length}>↶ Undo</button></div></div>
        </section>
        <aside className="side-panel">
          <div className="panel-heading"><div><span className="kicker">THE MATCH</span><h2>Game overview</h2></div><span className="live-dot"/></div>
          <div className="turn-card"><span className="turn-icon">{turn==='w'?'♔':'♚'}</span><div><small>NOW PLAYING</small><strong>{turn==='w'?'White':'Black'} to move</strong></div><span className="turn-number">0{turn==='w'?1:2}</span></div>
          <div className="status-line"><span>Game status</span><strong className={checked?'check-text':''}>{gameOver|| (checked?'Check':'In progress')}</strong></div>
          <div className="moves-section"><div className="moves-title"><h3>Move history</h3><span>{moveLog.length} HALF-MOVES</span></div>
            <div className="move-table"><div className="move-head"><span>#</span><span>WHITE</span><span>BLACK</span></div>
              {movePairs.length===0?<div className="no-moves"><span>♙</span><p>Your opening move awaits.</p><small>Move notation will appear here.</small></div>:movePairs.map(pair=><div className="move-row" key={pair.n}><span>{String(pair.n).padStart(2,'0')}</span><strong>{pair.w||'—'}</strong><strong>{pair.b||'—'}</strong></div>)}
            </div>
          </div>
          <div className="panel-bottom"><div className="tip-icon">✳</div><p><strong>Good to know</strong><br/>Take your time. The clock pauses automatically on your opponent's turn.</p></div>
          <button className="reset-button" onClick={reset}>Start a new match <span>↗</span></button>
        </aside>
      </div>
      <footer className="page-footer"><span>♞ &nbsp; BUILT FOR THE LOVE OF THE GAME</span><span>WHITE MOVES FIRST · GOOD LUCK</span></footer>
    </main>
    {gameOver&&<div className="modal-backdrop"><div className="result-modal"><span className="kicker">MATCH COMPLETE</span><div className="result-piece">♛</div><h2>{gameOver}</h2><p>{gameOver.includes('Draw')?'A well-fought game.':'A brilliant finish. Well played.'}</p><button onClick={reset}>Play again ↗</button></div></div>}
    {promotion&&<div className="modal-backdrop"><div className="promotion-modal"><span className="kicker">PAWN PROMOTION</span><h2>Choose your piece</h2><div>{['q','r','b','n'].map(type=><button key={type} onClick={()=>commitMove(promotion,type)}>{GLYPHS[turn+type]}</button>)}</div></div></div>}
  </div>;
}
