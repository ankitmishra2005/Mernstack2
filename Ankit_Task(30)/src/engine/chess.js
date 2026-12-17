export const FILES = 'abcdefgh';
export const START_BOARD = () => {
  const board = Array.from({ length: 8 }, () => Array(8).fill(null));
  const back = ['r','n','b','q','k','b','n','r'];
  for (let c=0;c<8;c++) {
    board[0][c] = { type: back[c], color: 'b' };
    board[1][c] = { type: 'p', color: 'b' };
    board[6][c] = { type: 'p', color: 'w' };
    board[7][c] = { type: back[c], color: 'w' };
  }
  return board;
};
export const cloneBoard = b => b.map(row => row.map(p => p ? {...p} : null));
export const squareName = (r,c) => FILES[c] + (8-r);
const inside = (r,c) => r>=0 && r<8 && c>=0 && c<8;

export function findKing(board, color) {
  for(let r=0;r<8;r++) for(let c=0;c<8;c++)
    if(board[r][c]?.type==='k' && board[r][c]?.color===color) return [r,c];
  return null;
}

export function isSquareAttacked(board, r, c, byColor) {
  const pawnDir = byColor === 'w' ? -1 : 1;
  for (const dc of [-1,1]) {
    const pr=r-pawnDir, pc=c-dc;
    if(inside(pr,pc) && board[pr][pc]?.color===byColor && board[pr][pc]?.type==='p') return true;
  }
  const knightSteps=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
  for(const [dr,dc] of knightSteps) {
    const nr=r+dr,nc=c+dc;
    if(inside(nr,nc) && board[nr][nc]?.color===byColor && board[nr][nc]?.type==='n') return true;
  }
  const kingSteps=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
  for(const [dr,dc] of kingSteps) {
    const nr=r+dr,nc=c+dc;
    if(inside(nr,nc) && board[nr][nc]?.color===byColor && board[nr][nc]?.type==='k') return true;
  }
  const rays=[
    {dirs:[[-1,0],[1,0],[0,-1],[0,1]],types:['r','q']},
    {dirs:[[-1,-1],[-1,1],[1,-1],[1,1]],types:['b','q']}
  ];
  for(const ray of rays) for(const [dr,dc] of ray.dirs) {
    let nr=r+dr,nc=c+dc;
    while(inside(nr,nc)) {
      const p=board[nr][nc];
      if(p) { if(p.color===byColor && ray.types.includes(p.type)) return true; break; }
      nr+=dr; nc+=dc;
    }
  }
  return false;
}
export function inCheck(board,color) {
  const king=findKing(board,color);
  return king ? isSquareAttacked(board,king[0],king[1],color==='w'?'b':'w') : true;
}
function pseudoMoves(board,r,c,rights,enPassant) {
  const p=board[r][c]; if(!p) return [];
  const moves=[]; const add=(toR,toC,extra={})=>{ if(inside(toR,toC)) moves.push({from:[r,c],to:[toR,toC],...extra}); };
  const color=p.color, enemy=color==='w'?'b':'w';
  if(p.type==='p') {
    const dir=color==='w'?-1:1, start=color==='w'?6:1, promotion=color==='w'?0:7;
    if(inside(r+dir,c) && !board[r+dir][c]) {
      add(r+dir,c,{promotion:r+dir===promotion});
      if(r===start && !board[r+2*dir][c]) add(r+2*dir,c,{doublePawn:true});
    }
    for(const dc of [-1,1]) {
      const nr=r+dir,nc=c+dc;
      if(inside(nr,nc) && board[nr][nc]?.color===enemy) add(nr,nc,{promotion:nr===promotion});
      if(enPassant && enPassant[0]===nr && enPassant[1]===nc) add(nr,nc,{enPassant:true});
    }
  } else if(p.type==='n') {
    for(const [dr,dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) {
      const nr=r+dr,nc=c+dc; if(inside(nr,nc) && board[nr][nc]?.color!==color) add(nr,nc);
    }
  } else if(p.type==='k') {
    for(let dr=-1;dr<=1;dr++) for(let dc=-1;dc<=1;dc++) if(dr||dc) {
      const nr=r+dr,nc=c+dc; if(inside(nr,nc) && board[nr][nc]?.color!==color) add(nr,nc);
    }
    const home=color==='w'?7:0, enemyColor=enemy;
    if(r===home && c===4 && !inCheck(board,color)) {
      if(rights[color].K && !board[home][5] && !board[home][6] &&
        board[home][7]?.type==='r' && board[home][7]?.color===color &&
        !isSquareAttacked(board,home,5,enemyColor) && !isSquareAttacked(board,home,6,enemyColor))
        add(home,6,{castle:'K'});
      if(rights[color].Q && !board[home][1] && !board[home][2] && !board[home][3] &&
        board[home][0]?.type==='r' && board[home][0]?.color===color &&
        !isSquareAttacked(board,home,3,enemyColor) && !isSquareAttacked(board,home,2,enemyColor))
        add(home,2,{castle:'Q'});
    }
  } else {
    const dirs=p.type==='r'?[[1,0],[-1,0],[0,1],[0,-1]]:
      p.type==='b'?[[1,1],[1,-1],[-1,1],[-1,-1]]:
      [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
    for(const [dr,dc] of dirs) {
      let nr=r+dr,nc=c+dc;
      while(inside(nr,nc)) {
        if(!board[nr][nc]) add(nr,nc);
        else { if(board[nr][nc].color!==color) add(nr,nc); break; }
        nr+=dr; nc+=dc;
      }
    }
  }
  return moves;
}
export function applyMove(board, move, rights, enPassant, promotionChoice='q') {
  const next=cloneBoard(board), [fr,fc]=move.from, [tr,tc]=move.to;
  const piece=next[fr][fc], captured=move.enPassant?next[fr][tc]:next[tr][tc];
  next[fr][fc]=null;
  if(move.enPassant) next[fr][tc]=null;
  next[tr][tc]={...piece};
  if(move.promotion) next[tr][tc].type=promotionChoice;
  if(move.castle==='K') { next[tr][5]=next[tr][7]; next[tr][7]=null; }
  if(move.castle==='Q') { next[tr][3]=next[tr][0]; next[tr][0]=null; }
  const newRights={w:{...rights.w},b:{...rights.b}};
  if(piece.type==='k') { newRights[piece.color].K=false; newRights[piece.color].Q=false; }
  if(piece.type==='r') {
    if(fr===7&&fc===0)newRights.w.Q=false; if(fr===7&&fc===7)newRights.w.K=false;
    if(fr===0&&fc===0)newRights.b.Q=false; if(fr===0&&fc===7)newRights.b.K=false;
  }
  if(captured?.type==='r') {
    if(tr===7&&tc===0)newRights.w.Q=false; if(tr===7&&tc===7)newRights.w.K=false;
    if(tr===0&&tc===0)newRights.b.Q=false; if(tr===0&&tc===7)newRights.b.K=false;
  }
  const nextEp=move.doublePawn?[(fr+tr)/2,fc]:null;
  return {board:next,rights:newRights,enPassant:nextEp,captured};
}
export function legalMovesForPiece(board,r,c,rights,enPassant) {
  const p=board[r][c]; if(!p) return [];
  return pseudoMoves(board,r,c,rights,enPassant).filter(move=>{
    const result=applyMove(board,move,rights,enPassant);
    return !inCheck(result.board,p.color);
  });
}
export function allLegalMoves(board,color,rights,enPassant) {
  const all=[];
  for(let r=0;r<8;r++) for(let c=0;c<8;c++)
    if(board[r][c]?.color===color) all.push(...legalMovesForPiece(board,r,c,rights,enPassant));
  return all;
}
export function moveNotation(board,move,rights,enPassant,opponentColor,promotion='q') {
  const p=board[move.from[0]][move.from[1]], [tr,tc]=move.to;
  if(move.castle) return move.castle==='K'?'O-O':'O-O-O';
  const capture=!!board[tr][tc]||move.enPassant;
  let text=(p.type==='p'?'':p.type.toUpperCase())+(capture&&p.type==='p'?FILES[move.from[1]]:'')+(capture?'x':'')+squareName(tr,tc);
  if(move.promotion) text+='='+promotion.toUpperCase();
  const result=applyMove(board,move,rights,enPassant,promotion);
  if(inCheck(result.board,opponentColor)) {
    text+=allLegalMoves(result.board,opponentColor,result.rights,result.enPassant).length===0?'#':'+';
  }
  return text;
}
