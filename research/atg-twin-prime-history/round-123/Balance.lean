import Std

/-! Normalized rational implications only. -/
namespace ATG.R123.Balance

theorem compareCosts (positiveFour markedLow markedHigh total small tail ε : Rat)
    (id : total = small+markedLow+markedHigh+tail)
    (cover : positiveFour ≤ markedLow) (bound : total-small-tail ≤ ε) :
    positiveFour+markedHigh ≤ ε := by grind

theorem balance (original oldCore newCore one two g h err : Rat)
    (first : original-one = oldCore-g+err)
    (second : oldCore-two = newCore-h) :
    original-newCore+g+h = err+one+two := by grind

theorem at37 (twins base semi raw core err : Rat)
    (id : base+semi-raw+err ≤ 2*twins)
    (a : 5521 ≤ 10000*base) (b : 0 ≤ semi) (c : 1000*core ≤ 540)
    (d : 10000*(raw-core) ≤ 57) (f : -1 ≤ 10000*err) :
    31 < 10000*twins := by grind

theorem at38 (twins base semi raw core err : Rat)
    (id : base+semi-raw+err ≤ 2*twins)
    (a : 5521 ≤ 10000*base) (b : 0 ≤ semi) (c : 1000*core ≤ 540)
    (d : 10000*(raw-core) ≤ 27) (f : -1 ≤ 10000*err) :
    45 < 10000*twins := by grind

theorem at39 (twins base semi raw core err : Rat)
    (id : base+semi-raw+err ≤ 2*twins)
    (a : 5521 ≤ 10000*base) (b : 0 ≤ semi) (c : 1000*core ≤ 540)
    (d : 10000*(raw-core) ≤ 19) (f : -1 ≤ 10000*err) :
    5 < 1000*twins := by grind

theorem noDeletion (pp core aa lost err base : Rat)
    (id : pp = base+aa-core+lost+err)
    (a : 5521 ≤ 10000*base) (b : 815 ≤ 100*lost)
    (c : 10000*pp ≤ 80001) (d : -58 ≤ 10000*err) :
    69 < 100*(core-aa) := by grind

#print axioms compareCosts
#print axioms balance
#print axioms at37
#print axioms at38
#print axioms at39
#print axioms noDeletion
end ATG.R123.Balance
