var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "front-colophon",
  "level": "1",
  "url": "front-colophon.html",
  "type": "Colophon",
  "number": "",
  "title": "Colophon",
  "body": "  "
},
{
  "id": "attribution",
  "level": "1",
  "url": "attribution.html",
  "type": "Preface",
  "number": "",
  "title": "Attribution and Acknowledgements",
  "body": " Attribution and Acknowledgements  This work includes materials used under license from the following works:  Basic Analysis I & II by Jiří Lebl is licensed under the CC-BY-NC-SA 4.0 license .  Calculus for Team-Based Inquiry Learning , edited by Steven Clontz and Drew Lewis, is licensed under the CC-BY-NC-SA 4.0 license .  Active Calculus - Multivariable by Nicholas Long, Mitchel T. Keller, and Steven Schlicker is licensd under the CC-BY-SA 4.0 license .    "
},
{
  "id": "sec-reals",
  "level": "1",
  "url": "sec-reals.html",
  "type": "Section",
  "number": "1.1",
  "title": "Real Numbers",
  "body": " Real Numbers   What is a \"number\"?    Things we think of as \"numbers\" seem to have the following properties:   In particular, these operations should both be commutative and associative, and obey distributive rules.    There are operations and that behave as we expect.  There are identity elements: for addition and for multiplication.  These operations have inverse operations and , respectively.  Every number has an additive inverse and every non-zero number has a multiplicative inverse.   Mathematicians call anything with these properties a field .    The set of rational numbers, denoted , is a field.    The set of constructible numbers are the lengths that can be constructed with a compass and straight edge, given a line segment of length . The number is constructible, but is not.   A classical geometry question asks if, given a cube, another cube of twice the volume can be constructed with a compass and a straight edge. Showing that this is impossible is equivalent to showing that is not constructible and took over 2000 years to solve.   The set of constructible numbers also forms a field.    The set of rational functions, i.e. functions of the form , where and are polynomials, is a field.    The rational numbers (and the constructible numbers) are an ordered field : we have an inequality operator such that for any two distinct rational numbers and , either or .     Consider the set of numbers .    Find a rational number that is an upper bound for ; that is, for every .    What is the smallest rational number that is an upper bound for ?     An ordered set has the least-upper-bound property if every nonempty subset that has an upper bound has a least upper bound.  An ordered field that has the least-upper-bound property is called complete .    If an ordered set has a least upper bound, this least upper bound is called the supremum of , and is denoted .  If an ordered set has a greatest lower bound, this least upper bound is called the infemum of , and is denoted .    The rational numbers does not have the least upper bound property as we saw in . In other words, is not complete.     There is a unique complete ordered field that contains the rational numbers.     Note that this theorem is saying two things: there exist complete ordered fields that contain the rationals, and further any two such fields are actually the same (i.e. it is unique).     The real numbers, denoted , are the unique complete ordered field containing .     You can think about \"building\" from by formally adding least upper bounds to every subset of .     What is the least upper bound for the set ?      The real numbers by definition have the least upper bound property. Show that they also have the greatest lower bound property, i.e. for any subset with a lower bound, exists (and is an element of ).    Let have a lower bound , so for all .  Let . Since for all , for all , and for all . So has an upper bound of .  Then has a least upper bound . is a greatest lower bound for .    "
},
{
  "id": "sec-reals-2",
  "level": "2",
  "url": "sec-reals.html#sec-reals-2",
  "type": "Question",
  "number": "1.1.1",
  "title": "",
  "body": " What is a \"number\"?  "
},
{
  "id": "sec-reals-3",
  "level": "2",
  "url": "sec-reals.html#sec-reals-3",
  "type": "Observation",
  "number": "1.1.2",
  "title": "",
  "body": " Things we think of as \"numbers\" seem to have the following properties:   In particular, these operations should both be commutative and associative, and obey distributive rules.    There are operations and that behave as we expect.  There are identity elements: for addition and for multiplication.  These operations have inverse operations and , respectively.  Every number has an additive inverse and every non-zero number has a multiplicative inverse.   Mathematicians call anything with these properties a field .  "
},
{
  "id": "sec-reals-4",
  "level": "2",
  "url": "sec-reals.html#sec-reals-4",
  "type": "Example",
  "number": "1.1.3",
  "title": "",
  "body": " The set of rational numbers, denoted , is a field.  "
},
{
  "id": "sec-reals-5",
  "level": "2",
  "url": "sec-reals.html#sec-reals-5",
  "type": "Example",
  "number": "1.1.4",
  "title": "",
  "body": " The set of constructible numbers are the lengths that can be constructed with a compass and straight edge, given a line segment of length . The number is constructible, but is not.   A classical geometry question asks if, given a cube, another cube of twice the volume can be constructed with a compass and a straight edge. Showing that this is impossible is equivalent to showing that is not constructible and took over 2000 years to solve.   The set of constructible numbers also forms a field.  "
},
{
  "id": "sec-reals-6",
  "level": "2",
  "url": "sec-reals.html#sec-reals-6",
  "type": "Example",
  "number": "1.1.5",
  "title": "",
  "body": " The set of rational functions, i.e. functions of the form , where and are polynomials, is a field.  "
},
{
  "id": "sec-reals-7",
  "level": "2",
  "url": "sec-reals.html#sec-reals-7",
  "type": "Observation",
  "number": "1.1.6",
  "title": "",
  "body": " The rational numbers (and the constructible numbers) are an ordered field : we have an inequality operator such that for any two distinct rational numbers and , either or .  "
},
{
  "id": "activity-q-lub",
  "level": "2",
  "url": "sec-reals.html#activity-q-lub",
  "type": "Activity",
  "number": "1.1.7",
  "title": "",
  "body": "  Consider the set of numbers .    Find a rational number that is an upper bound for ; that is, for every .    What is the smallest rational number that is an upper bound for ?   "
},
{
  "id": "sec-reals-9",
  "level": "2",
  "url": "sec-reals.html#sec-reals-9",
  "type": "Definition",
  "number": "1.1.8",
  "title": "",
  "body": " An ordered set has the least-upper-bound property if every nonempty subset that has an upper bound has a least upper bound.  An ordered field that has the least-upper-bound property is called complete .  "
},
{
  "id": "sec-reals-10",
  "level": "2",
  "url": "sec-reals.html#sec-reals-10",
  "type": "Definition",
  "number": "1.1.9",
  "title": "",
  "body": " If an ordered set has a least upper bound, this least upper bound is called the supremum of , and is denoted .  If an ordered set has a greatest lower bound, this least upper bound is called the infemum of , and is denoted .  "
},
{
  "id": "sec-reals-11",
  "level": "2",
  "url": "sec-reals.html#sec-reals-11",
  "type": "Example",
  "number": "1.1.10",
  "title": "",
  "body": " The rational numbers does not have the least upper bound property as we saw in . In other words, is not complete.  "
},
{
  "id": "thm-r-uniqe",
  "level": "2",
  "url": "sec-reals.html#thm-r-uniqe",
  "type": "Theorem",
  "number": "1.1.11",
  "title": "",
  "body": "  There is a unique complete ordered field that contains the rational numbers.   "
},
{
  "id": "sec-reals-13",
  "level": "2",
  "url": "sec-reals.html#sec-reals-13",
  "type": "Remark",
  "number": "1.1.12",
  "title": "",
  "body": " Note that this theorem is saying two things: there exist complete ordered fields that contain the rationals, and further any two such fields are actually the same (i.e. it is unique).  "
},
{
  "id": "def-reals",
  "level": "2",
  "url": "sec-reals.html#def-reals",
  "type": "Definition",
  "number": "1.1.13",
  "title": "",
  "body": "  The real numbers, denoted , are the unique complete ordered field containing .   "
},
{
  "id": "sec-reals-15",
  "level": "2",
  "url": "sec-reals.html#sec-reals-15",
  "type": "Remark",
  "number": "1.1.14",
  "title": "",
  "body": " You can think about \"building\" from by formally adding least upper bounds to every subset of .  "
},
{
  "id": "sec-reals-16",
  "level": "2",
  "url": "sec-reals.html#sec-reals-16",
  "type": "Activity",
  "number": "1.1.15",
  "title": "",
  "body": "  What is the least upper bound for the set ?   "
},
{
  "id": "sec-reals-17",
  "level": "2",
  "url": "sec-reals.html#sec-reals-17",
  "type": "Activity",
  "number": "1.1.16",
  "title": "",
  "body": "  The real numbers by definition have the least upper bound property. Show that they also have the greatest lower bound property, i.e. for any subset with a lower bound, exists (and is an element of ).    Let have a lower bound , so for all .  Let . Since for all , for all , and for all . So has an upper bound of .  Then has a least upper bound . is a greatest lower bound for .   "
},
{
  "id": "sec-sequences",
  "level": "1",
  "url": "sec-sequences.html",
  "type": "Section",
  "number": "1.2",
  "title": "Sequences",
  "body": " Sequences    Informally, a sequence (of real numbers) is an infinite list of real numbers.  Formally, a sequence is a function from the natural numbers to the real numbers . Rather than writing , we typically use to refer to the nth term of the sequence, and write to represent the whole sequence.      is a sequence. It represents the function from to given by We could also represent this sequence as .     For each of the following sequences:  Write the first 5 terms of the sequence.  Plot the points on a graph.  Describe the behavior of the sequence as becomes large.                  The greatest lower bound of is , and .                  .                  The least upper bound of is .                  The sequence alternates between and .                  The sequence increases but never exceeds .                  The sequence oscillates around zero with decreasing absolute value.                  The sequence increases with no apparent upper bound.                  The sequence alternates between and .                  The sequence increases and seems like it may have an upper bound.        A sequence is said to converge to , or simply to converge , if for every , there exists some such that if , then .  In other words, the sequence converges to if no matter how close we want the sequence to be to , eventually the sequence gets and stays that close to .  If the sequence converges to , we often write . If a sequence does not converge, we say it diverges .    The condition is equivalent to saying .       n=10  L=1  epsilon=0.2  seq=[1.25,0.9,1.4,0.5,1.17,0.75,1.1,1.08,1.05,0.88,0.94,1.1]  offset=[1,1,1,1,1,-1,1,-1,1,-1,1]    L-\\epsilon  L+\\epsilon  L       N        L-\\epsilon  L+\\epsilon    a_{${k+1}}      A graph of sequence points showing eventually all sequence points are within of .    Once , we see that .     The sequence converges to zero. To see this, let be any positive real number. Then set to be the next integer larger than . By construction, for all , , so . Thus the sequence converges to zero.    The sequence diverges. Let be any number. If , then for every odd . Conversely, if , then for every even . Thus the sequence diverges.    If is a function with , then the sequence also converges to .    Since , the sequence converges to .    A sequence is called monotonic if its terms are all increasing (i.e. for all ), or if its terms are all decreasing (i.e. for all ).     Which of the following sequences are monotonic?                Sequences 1, 3, and 5 are monotonic.     Every bounded monotonic sequence converges.    Without loss of generality, let be an increasing bounded sequence. By the least upper bound property, let be its least upper bound.  We claim converges to . Let . If for every , then is an upper bound of smaller than , a contradiction. Thus, for some , . Since the sequence is increasing, we have for all , so the sequence converges.    The sequence is increasing and bounded, so it converges.  We will see later that this sequence converges to .    A sequence is called a subsequence of another sequence if there is an increasing sequence of natural numbers such that for each .  In other words, a subsequence of a sequence is formed by dropping some terms from a sequence, but without changing the order.    The sequence is a subsequence of the sequence .     A sequence converges to if and only if every subsequence also converges to .     One direction is trivial since a sequence is a subsequence of itself.  So suppose is a subsequence, and that . Let . Then there exists such that for all . choose such that . Then for any , , so . Thus the subsequence converges.    Consider the sequence . The subsequence of odd terms is which converges to , and the subsequence of even terms is which converges to . Since two subsequences converge to different things, the sequence diverges.     Determine if each of the following sequences converge, and if so, to what.          Write . Let , and choose such that . Then for , , so . So for we have . Thus the sequence converges to .           Let . Let be an integer larger than . Then for , , so and thus . Thus for , , so the sequence converges to .           Let . Since , we can choose such that for . Then for all , , so . Thus this sequence converges to       The sequence where     The subsequence of the even terms converges to zero while the subsequence of the odd terms converges to 1, so this sequence diverges by .      Let us consider the sequence whose terms are given by . We note that Note that this difference is the same as plugging into ; but since is a concave down decreasing function, it lies below its tangent line at zero of ; thus , and plugging in and rearranging yields , so this sequence is decreasing.  To see it is bounded, note that is a left endpoint Riemann sum for the (decreasing) function on the interval , so . Thus we have for all . So our sequence is bounded and monotonic, and hence convergent.  The number this sequence converges to is called the Euler-Mascheroni constant , denoted , and has an approximate value of .   "
},
{
  "id": "sec-sequences-2",
  "level": "2",
  "url": "sec-sequences.html#sec-sequences-2",
  "type": "Definition",
  "number": "1.2.1",
  "title": "",
  "body": "  Informally, a sequence (of real numbers) is an infinite list of real numbers.  Formally, a sequence is a function from the natural numbers to the real numbers . Rather than writing , we typically use to refer to the nth term of the sequence, and write to represent the whole sequence.   "
},
{
  "id": "sec-sequences-3",
  "level": "2",
  "url": "sec-sequences.html#sec-sequences-3",
  "type": "Example",
  "number": "1.2.2",
  "title": "",
  "body": "  is a sequence. It represents the function from to given by We could also represent this sequence as .  "
},
{
  "id": "sec-sequences-4",
  "level": "2",
  "url": "sec-sequences.html#sec-sequences-4",
  "type": "Activity",
  "number": "1.2.3",
  "title": "",
  "body": "  For each of the following sequences:  Write the first 5 terms of the sequence.  Plot the points on a graph.  Describe the behavior of the sequence as becomes large.                  The greatest lower bound of is , and .                  .                  The least upper bound of is .                  The sequence alternates between and .                  The sequence increases but never exceeds .                  The sequence oscillates around zero with decreasing absolute value.                  The sequence increases with no apparent upper bound.                  The sequence alternates between and .                  The sequence increases and seems like it may have an upper bound.      "
},
{
  "id": "def-seq-convergence",
  "level": "2",
  "url": "sec-sequences.html#def-seq-convergence",
  "type": "Definition",
  "number": "1.2.4",
  "title": "",
  "body": " A sequence is said to converge to , or simply to converge , if for every , there exists some such that if , then .  In other words, the sequence converges to if no matter how close we want the sequence to be to , eventually the sequence gets and stays that close to .  If the sequence converges to , we often write . If a sequence does not converge, we say it diverges .  "
},
{
  "id": "sec-sequences-6",
  "level": "2",
  "url": "sec-sequences.html#sec-sequences-6",
  "type": "Remark",
  "number": "1.2.5",
  "title": "",
  "body": " The condition is equivalent to saying .  "
},
{
  "id": "sec-sequences-7",
  "level": "2",
  "url": "sec-sequences.html#sec-sequences-7",
  "type": "Figure",
  "number": "1.2.6",
  "title": "",
  "body": "    n=10  L=1  epsilon=0.2  seq=[1.25,0.9,1.4,0.5,1.17,0.75,1.1,1.08,1.05,0.88,0.94,1.1]  offset=[1,1,1,1,1,-1,1,-1,1,-1,1]    L-\\epsilon  L+\\epsilon  L       N        L-\\epsilon  L+\\epsilon    a_{${k+1}}      A graph of sequence points showing eventually all sequence points are within of .    Once , we see that .   "
},
{
  "id": "sec-sequences-8",
  "level": "2",
  "url": "sec-sequences.html#sec-sequences-8",
  "type": "Example",
  "number": "1.2.7",
  "title": "",
  "body": " The sequence converges to zero. To see this, let be any positive real number. Then set to be the next integer larger than . By construction, for all , , so . Thus the sequence converges to zero.  "
},
{
  "id": "sec-sequences-9",
  "level": "2",
  "url": "sec-sequences.html#sec-sequences-9",
  "type": "Example",
  "number": "1.2.8",
  "title": "",
  "body": " The sequence diverges. Let be any number. If , then for every odd . Conversely, if , then for every even . Thus the sequence diverges.  "
},
{
  "id": "sec-sequences-10",
  "level": "2",
  "url": "sec-sequences.html#sec-sequences-10",
  "type": "Proposition",
  "number": "1.2.9",
  "title": "",
  "body": " If is a function with , then the sequence also converges to .  "
},
{
  "id": "sec-sequences-11",
  "level": "2",
  "url": "sec-sequences.html#sec-sequences-11",
  "type": "Example",
  "number": "1.2.10",
  "title": "",
  "body": " Since , the sequence converges to .  "
},
{
  "id": "sec-sequences-12",
  "level": "2",
  "url": "sec-sequences.html#sec-sequences-12",
  "type": "Definition",
  "number": "1.2.11",
  "title": "",
  "body": " A sequence is called monotonic if its terms are all increasing (i.e. for all ), or if its terms are all decreasing (i.e. for all ).  "
},
{
  "id": "sec-sequences-13",
  "level": "2",
  "url": "sec-sequences.html#sec-sequences-13",
  "type": "Activity",
  "number": "1.2.12",
  "title": "",
  "body": "  Which of the following sequences are monotonic?                Sequences 1, 3, and 5 are monotonic.   "
},
{
  "id": "sec-sequences-14",
  "level": "2",
  "url": "sec-sequences.html#sec-sequences-14",
  "type": "Theorem",
  "number": "1.2.13",
  "title": "",
  "body": " Every bounded monotonic sequence converges.  "
},
{
  "id": "sec-sequences-15",
  "level": "2",
  "url": "sec-sequences.html#sec-sequences-15",
  "type": "Proof",
  "number": "1.2.1",
  "title": "",
  "body": " Without loss of generality, let be an increasing bounded sequence. By the least upper bound property, let be its least upper bound.  We claim converges to . Let . If for every , then is an upper bound of smaller than , a contradiction. Thus, for some , . Since the sequence is increasing, we have for all , so the sequence converges.  "
},
{
  "id": "sec-sequences-16",
  "level": "2",
  "url": "sec-sequences.html#sec-sequences-16",
  "type": "Example",
  "number": "1.2.14",
  "title": "",
  "body": " The sequence is increasing and bounded, so it converges.  We will see later that this sequence converges to .  "
},
{
  "id": "sec-sequences-17",
  "level": "2",
  "url": "sec-sequences.html#sec-sequences-17",
  "type": "Definition",
  "number": "1.2.15",
  "title": "",
  "body": " A sequence is called a subsequence of another sequence if there is an increasing sequence of natural numbers such that for each .  In other words, a subsequence of a sequence is formed by dropping some terms from a sequence, but without changing the order.  "
},
{
  "id": "sec-sequences-18",
  "level": "2",
  "url": "sec-sequences.html#sec-sequences-18",
  "type": "Example",
  "number": "1.2.16",
  "title": "",
  "body": " The sequence is a subsequence of the sequence .  "
},
{
  "id": "thm-subseq-converge",
  "level": "2",
  "url": "sec-sequences.html#thm-subseq-converge",
  "type": "Theorem",
  "number": "1.2.17",
  "title": "",
  "body": "  A sequence converges to if and only if every subsequence also converges to .   "
},
{
  "id": "sec-sequences-20",
  "level": "2",
  "url": "sec-sequences.html#sec-sequences-20",
  "type": "Proof",
  "number": "1.2.2",
  "title": "",
  "body": " One direction is trivial since a sequence is a subsequence of itself.  So suppose is a subsequence, and that . Let . Then there exists such that for all . choose such that . Then for any , , so . Thus the subsequence converges.  "
},
{
  "id": "sec-sequences-21",
  "level": "2",
  "url": "sec-sequences.html#sec-sequences-21",
  "type": "Example",
  "number": "1.2.18",
  "title": "",
  "body": " Consider the sequence . The subsequence of odd terms is which converges to , and the subsequence of even terms is which converges to . Since two subsequences converge to different things, the sequence diverges.  "
},
{
  "id": "sec-sequences-22",
  "level": "2",
  "url": "sec-sequences.html#sec-sequences-22",
  "type": "Activity",
  "number": "1.2.19",
  "title": "",
  "body": "  Determine if each of the following sequences converge, and if so, to what.          Write . Let , and choose such that . Then for , , so . So for we have . Thus the sequence converges to .           Let . Let be an integer larger than . Then for , , so and thus . Thus for , , so the sequence converges to .           Let . Since , we can choose such that for . Then for all , , so . Thus this sequence converges to       The sequence where     The subsequence of the even terms converges to zero while the subsequence of the odd terms converges to 1, so this sequence diverges by .    "
},
{
  "id": "sec-sequences-23",
  "level": "2",
  "url": "sec-sequences.html#sec-sequences-23",
  "type": "Example",
  "number": "1.2.20",
  "title": "",
  "body": " Let us consider the sequence whose terms are given by . We note that Note that this difference is the same as plugging into ; but since is a concave down decreasing function, it lies below its tangent line at zero of ; thus , and plugging in and rearranging yields , so this sequence is decreasing.  To see it is bounded, note that is a left endpoint Riemann sum for the (decreasing) function on the interval , so . Thus we have for all . So our sequence is bounded and monotonic, and hence convergent.  The number this sequence converges to is called the Euler-Mascheroni constant , denoted , and has an approximate value of .  "
},
{
  "id": "sec-series",
  "level": "1",
  "url": "sec-series.html",
  "type": "Section",
  "number": "1.3",
  "title": "Series",
  "body": " Series   In , we encountered a few examples of sequences of partial sums like and . We want to generalize this idea into a new concept called a series     Given a sequence , we can define a series of partial sums by . Instead of writing or , we use the notation to represent the series.  We say the series converges (respectively, diverges ) when its sequence of partial sums converges (respectively, diverges). If the series converges to , we often write .    We write to represent the sequence of partial sums .     Write the first 5 terms (i.e. partial sums) of each of the following series.                                              If is a convergent series, then the sequence must converge to .  In other words, a necessary but not sufficient condition for a series to converge is that its underlying sequence must converge to .    Suppose converges to . Let . Then there exists such that for all . Then for all , we have . Thus the sequence converges to .     An important thing to internalize is that knowing that the terms go to zero is not enough to conclude that converges. They must go to zero fast enough . We will soon see several different characterizations of what fast enough means.   Lets look at some special kinds of series. We previously looked at a geometric series  .     Determine if converges or diverges.    The -th partial sum is , which converges to .      Determine if converges or diverges.    The -th partial sum is , which converges to .      Determine if converges or diverges.    The -th partial sum is , which diverges.      Make a conjecture by completing this statement: The series converges if and only if ...       A geometric series diverges when and converges to when .          Determine if each of the following series converge or diverge. If they converge, find their limit.          This is a geometric series with so it converges.           This is a geometric series with so it diverges.           This is a multiple of a geometric series with so it converges.           This is a multiple of a geometric series with . Since the series converges.     Lets now return to two series we examined previously.    The series is called the harmonic series .     Compute the first 10 terms (partial sums) of this series.      Compute the first 100 terms (partial sums) of this series.      Compute the first 1000 terms (partial sums) of this series.      Formulate a conjecture about whether this series converges or diverges.       The harmonic series diverges.    For , group the terms of the partial sum as follows:   For , the group ending with contains terms, each of which is at least . Thus the sum of each group is at least   There are such groups after the initial term, so   These partial sums are unbounded. Therefore, the sequence of partial sums, i.e. the series, diverges.     Now consider the series .    Compute the first 10 terms (partial sums) of this series.      Compute the first 100 terms (partial sums) of this series.      Compute the first 1000 terms (partial sums) of this series.      Formulate a conjecture about whether this series converges or diverges.       The series converges\/diverges.    For , group the terms of the partial sum as follows:   For , the group ending with contains terms, each at most . Thus the sum of each group is at most   Consequently,   The sequence of partial sums is monotonic, and bounded above by . Thus the series converges.     The question of what value the series converges to is known as the Basel Problem. It was first posed in 1650 and not solved until 1734 by Leonhard Euler.     A -series is a series of the form .      A -series of the form converges for and diverges for .    To prove this, we need to generalize our argument above into the following.   Cauchy Condensation Test   Let be a series where the terms form a decreasing sequence of positive numbers. Then the series converges if and only if the series converges.    We will prove slightly more strongly that . For the first inequality, let be the -th partial sum . Then   Now let be the -th partial sum (so that the above can be rewritten as ). Then Combining these, we now have . Thus, the sequence is bounded if and only if the sequence is bounded. Since they are both increasing, we have that converges if and only if converges.    Now, if we take a -series , we see that which is a geometric series with and thus converges when and diverges when .    Show that diverges.    Apply the Cauchy condensation test and look at . Since this is a multiple of the harmonic series, both this and the original series diverge.    "
},
{
  "id": "sec-series-2",
  "level": "2",
  "url": "sec-series.html#sec-series-2",
  "type": "Observation",
  "number": "1.3.1",
  "title": "",
  "body": " In , we encountered a few examples of sequences of partial sums like and . We want to generalize this idea into a new concept called a series   "
},
{
  "id": "sec-series-3",
  "level": "2",
  "url": "sec-series.html#sec-series-3",
  "type": "Definition",
  "number": "1.3.2",
  "title": "",
  "body": " Given a sequence , we can define a series of partial sums by . Instead of writing or , we use the notation to represent the series.  We say the series converges (respectively, diverges ) when its sequence of partial sums converges (respectively, diverges). If the series converges to , we often write .  "
},
{
  "id": "sec-series-4",
  "level": "2",
  "url": "sec-series.html#sec-series-4",
  "type": "Example",
  "number": "1.3.3",
  "title": "",
  "body": " We write to represent the sequence of partial sums .  "
},
{
  "id": "sec-series-5",
  "level": "2",
  "url": "sec-series.html#sec-series-5",
  "type": "Activity",
  "number": "1.3.4",
  "title": "",
  "body": "  Write the first 5 terms (i.e. partial sums) of each of the following series.                                           "
},
{
  "id": "prop-terms-zero",
  "level": "2",
  "url": "sec-series.html#prop-terms-zero",
  "type": "Proposition",
  "number": "1.3.5",
  "title": "",
  "body": "  If is a convergent series, then the sequence must converge to .  In other words, a necessary but not sufficient condition for a series to converge is that its underlying sequence must converge to .    Suppose converges to . Let . Then there exists such that for all . Then for all , we have . Thus the sequence converges to .   "
},
{
  "id": "sec-series-7",
  "level": "2",
  "url": "sec-series.html#sec-series-7",
  "type": "Remark",
  "number": "1.3.6",
  "title": "",
  "body": " An important thing to internalize is that knowing that the terms go to zero is not enough to conclude that converges. They must go to zero fast enough . We will soon see several different characterizations of what fast enough means.  "
},
{
  "id": "sec-series-8",
  "level": "2",
  "url": "sec-series.html#sec-series-8",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "geometric series "
},
{
  "id": "sec-series-9",
  "level": "2",
  "url": "sec-series.html#sec-series-9",
  "type": "Activity",
  "number": "1.3.7",
  "title": "",
  "body": "   Determine if converges or diverges.    The -th partial sum is , which converges to .      Determine if converges or diverges.    The -th partial sum is , which converges to .      Determine if converges or diverges.    The -th partial sum is , which diverges.      Make a conjecture by completing this statement: The series converges if and only if ...    "
},
{
  "id": "thm-geometric-series",
  "level": "2",
  "url": "sec-series.html#thm-geometric-series",
  "type": "Theorem",
  "number": "1.3.8",
  "title": "",
  "body": "  A geometric series diverges when and converges to when .       "
},
{
  "id": "sec-series-11",
  "level": "2",
  "url": "sec-series.html#sec-series-11",
  "type": "Activity",
  "number": "1.3.9",
  "title": "",
  "body": "  Determine if each of the following series converge or diverge. If they converge, find their limit.          This is a geometric series with so it converges.           This is a geometric series with so it diverges.           This is a multiple of a geometric series with so it converges.           This is a multiple of a geometric series with . Since the series converges.    "
},
{
  "id": "sec-series-13",
  "level": "2",
  "url": "sec-series.html#sec-series-13",
  "type": "Activity",
  "number": "1.3.10",
  "title": "",
  "body": "  The series is called the harmonic series .     Compute the first 10 terms (partial sums) of this series.      Compute the first 100 terms (partial sums) of this series.      Compute the first 1000 terms (partial sums) of this series.      Formulate a conjecture about whether this series converges or diverges.    "
},
{
  "id": "thm-harmonic-series",
  "level": "2",
  "url": "sec-series.html#thm-harmonic-series",
  "type": "Theorem",
  "number": "1.3.11",
  "title": "",
  "body": "  The harmonic series diverges.    For , group the terms of the partial sum as follows:   For , the group ending with contains terms, each of which is at least . Thus the sum of each group is at least   There are such groups after the initial term, so   These partial sums are unbounded. Therefore, the sequence of partial sums, i.e. the series, diverges.   "
},
{
  "id": "sec-series-15",
  "level": "2",
  "url": "sec-series.html#sec-series-15",
  "type": "Activity",
  "number": "1.3.12",
  "title": "",
  "body": " Now consider the series .    Compute the first 10 terms (partial sums) of this series.      Compute the first 100 terms (partial sums) of this series.      Compute the first 1000 terms (partial sums) of this series.      Formulate a conjecture about whether this series converges or diverges.    "
},
{
  "id": "thm-p2-series",
  "level": "2",
  "url": "sec-series.html#thm-p2-series",
  "type": "Theorem",
  "number": "1.3.13",
  "title": "",
  "body": "  The series converges\/diverges.    For , group the terms of the partial sum as follows:   For , the group ending with contains terms, each at most . Thus the sum of each group is at most   Consequently,   The sequence of partial sums is monotonic, and bounded above by . Thus the series converges.   "
},
{
  "id": "sec-series-18",
  "level": "2",
  "url": "sec-series.html#sec-series-18",
  "type": "Definition",
  "number": "1.3.14",
  "title": "",
  "body": "  A -series is a series of the form .   "
},
{
  "id": "thm-p-series",
  "level": "2",
  "url": "sec-series.html#thm-p-series",
  "type": "Theorem",
  "number": "1.3.15",
  "title": "",
  "body": "  A -series of the form converges for and diverges for .   "
},
{
  "id": "thm-cauchy-condensation",
  "level": "2",
  "url": "sec-series.html#thm-cauchy-condensation",
  "type": "Theorem",
  "number": "1.3.16",
  "title": "Cauchy Condensation Test.",
  "body": " Cauchy Condensation Test   Let be a series where the terms form a decreasing sequence of positive numbers. Then the series converges if and only if the series converges.    We will prove slightly more strongly that . For the first inequality, let be the -th partial sum . Then   Now let be the -th partial sum (so that the above can be rewritten as ). Then Combining these, we now have . Thus, the sequence is bounded if and only if the sequence is bounded. Since they are both increasing, we have that converges if and only if converges.   "
},
{
  "id": "activity-n-log-n",
  "level": "2",
  "url": "sec-series.html#activity-n-log-n",
  "type": "Activity",
  "number": "1.3.17",
  "title": "",
  "body": "  Show that diverges.    Apply the Cauchy condensation test and look at . Since this is a multiple of the harmonic series, both this and the original series diverge.   "
},
{
  "id": "sec-comparison",
  "level": "1",
  "url": "sec-comparison.html",
  "type": "Section",
  "number": "1.4",
  "title": "Comparison Tests",
  "body": " Comparison Tests  In proving that -series converge in , we implicitly made use of the following.   Comparison Test   Let and be two series.  If converges and for all , then also converges.  If diverges and for all , then also diverges.      First, suppose converges to and for all . Then for every , , so the series is a bounded, monotonic sequence and hence converges.  Now suppose instead diverges and for all . Suppose is any real number. Then since is increasing and divergent, there exists such that . Then . Since the series gets larger than any real number, we see that diverges as well.     Because the first finitely many terms don't affect whether a sequence or series converges or not, the comparison test can be strengthened: it is enough to know that eventually  (i.e. there exists such that for all ).    Consider the series . Since , . Then since the harmonic series diverges, the series diverges as well.    Consider the series . Since , . Since this -series converges, we have must also converge.     Use the comparison test to determine if each of the following series converge or diverge.          Since , we have and thus . Since is a divergent -series ( , the original series also diverges by the direct comparison test.           Since , we have s . Since is a convergent -series ( , the original series also converges by the direct comparison test.           Since , we have s . Since is a convergent geometric series ( , the original series also converges by the direct comparison test.           This series is not a good candidate for direct comparison.      As we saw in the last part of the previous activity, direct comparison is not always effective, even if qualitatively one series seems to behave like another.    Limit Comparison Test   Let and be two series with and for all . Suppose that for some . Then either and both converge, or they both diverge.    By the definition of the limit of a sequence, there exists such that for , . If diverges, then we have , so also diverges by the direct comparison test. If instead converges, then , so converges by direct comparison test.     Since and the -series converges, by the limit comparison test we know that also converges.     Use an appropriate comparison test to determine if each of the following series converge or diverge.          Since the series is a divergent -series ( ) and , the original series also diverges by the limit comparison test.           Since the series is a convergent -series ( ) and , the original series also converges by the limit comparison test.           Since the series is a convergent geometric series ( ) and , the original series also converges by the limit comparison test.           Since the series is a convergent -series ( ) and , the original series also converges by the limit comparison test.     "
},
{
  "id": "sec-comparison-3",
  "level": "2",
  "url": "sec-comparison.html#sec-comparison-3",
  "type": "Theorem",
  "number": "1.4.1",
  "title": "Comparison Test.",
  "body": " Comparison Test   Let and be two series.  If converges and for all , then also converges.  If diverges and for all , then also diverges.      First, suppose converges to and for all . Then for every , , so the series is a bounded, monotonic sequence and hence converges.  Now suppose instead diverges and for all . Suppose is any real number. Then since is increasing and divergent, there exists such that . Then . Since the series gets larger than any real number, we see that diverges as well.   "
},
{
  "id": "sec-comparison-4",
  "level": "2",
  "url": "sec-comparison.html#sec-comparison-4",
  "type": "Remark",
  "number": "1.4.2",
  "title": "",
  "body": " Because the first finitely many terms don't affect whether a sequence or series converges or not, the comparison test can be strengthened: it is enough to know that eventually  (i.e. there exists such that for all ).  "
},
{
  "id": "sec-comparison-5",
  "level": "2",
  "url": "sec-comparison.html#sec-comparison-5",
  "type": "Example",
  "number": "1.4.3",
  "title": "",
  "body": " Consider the series . Since , . Then since the harmonic series diverges, the series diverges as well.  "
},
{
  "id": "sec-comparison-6",
  "level": "2",
  "url": "sec-comparison.html#sec-comparison-6",
  "type": "Example",
  "number": "1.4.4",
  "title": "",
  "body": " Consider the series . Since , . Since this -series converges, we have must also converge.  "
},
{
  "id": "sec-comparison-7",
  "level": "2",
  "url": "sec-comparison.html#sec-comparison-7",
  "type": "Activity",
  "number": "1.4.5",
  "title": "",
  "body": "  Use the comparison test to determine if each of the following series converge or diverge.          Since , we have and thus . Since is a divergent -series ( , the original series also diverges by the direct comparison test.           Since , we have s . Since is a convergent -series ( , the original series also converges by the direct comparison test.           Since , we have s . Since is a convergent geometric series ( , the original series also converges by the direct comparison test.           This series is not a good candidate for direct comparison.    "
},
{
  "id": "sec-comparison-8",
  "level": "2",
  "url": "sec-comparison.html#sec-comparison-8",
  "type": "Remark",
  "number": "1.4.6",
  "title": "",
  "body": " As we saw in the last part of the previous activity, direct comparison is not always effective, even if qualitatively one series seems to behave like another.  "
},
{
  "id": "thm-limit-comparison",
  "level": "2",
  "url": "sec-comparison.html#thm-limit-comparison",
  "type": "Theorem",
  "number": "1.4.7",
  "title": "Limit Comparison Test.",
  "body": " Limit Comparison Test   Let and be two series with and for all . Suppose that for some . Then either and both converge, or they both diverge.    By the definition of the limit of a sequence, there exists such that for , . If diverges, then we have , so also diverges by the direct comparison test. If instead converges, then , so converges by direct comparison test.   "
},
{
  "id": "sec-comparison-10",
  "level": "2",
  "url": "sec-comparison.html#sec-comparison-10",
  "type": "Example",
  "number": "1.4.8",
  "title": "",
  "body": " Since and the -series converges, by the limit comparison test we know that also converges.  "
},
{
  "id": "sec-comparison-11",
  "level": "2",
  "url": "sec-comparison.html#sec-comparison-11",
  "type": "Activity",
  "number": "1.4.9",
  "title": "",
  "body": "  Use an appropriate comparison test to determine if each of the following series converge or diverge.          Since the series is a divergent -series ( ) and , the original series also diverges by the limit comparison test.           Since the series is a convergent -series ( ) and , the original series also converges by the limit comparison test.           Since the series is a convergent geometric series ( ) and , the original series also converges by the limit comparison test.           Since the series is a convergent -series ( ) and , the original series also converges by the limit comparison test.    "
},
{
  "id": "sec-alternating",
  "level": "1",
  "url": "sec-alternating.html",
  "type": "Section",
  "number": "1.5",
  "title": "Alternating Series and Rearrangements",
  "body": " Alternating Series and Rearrangements  We have so far been mostly focusing on series with positive terms. Here we consider sequences with both positive and negative terms.  Let us use the alternating harmonic series as an example: .    The alternating harmonic series converges.    Let be the -th partial sum. Then   Note that the series converges to some number by e.g. the limit comparison test with the -series .  Now let be given. Choose such that  is even (so );   ; and   for all .  Now suppose . If is even, then . If is odd, then write for some . Note that , so . Then     If we take a different approach, we can actually determine what this series converges to.         First recall that converges to a number .  Now consider the partial sum Then we see   Since we already know the alternating harmonic series converges, and we found a subsequence converging to , by the alternating harmonic series must also converge to .      Let be the sequence given by      Write the first 15 terms of the sequence .         Do you think the series converges? If so, to what?      Find an expression for , , and .     , , and .      Let be a series. If is a bijection, then we call a rearrangement of the series.     Let be the sequence given by . The series is a rearrangement of the alternating harmonic series and converges to .    Let be the -th partial sum. In , we deduced that . Similar to the proof of , we can get a common denominator and after some algebraic simplification observe . This series converges (e.g. by limit comparison to ), so by an argument analogous to the proof of , we can show this series converges.  We can also adapt the proof of to see what this converges to. We compute Note that , so we have . Since the series converges and this subsequence converges to , we have .    This example motivates the following definition.   A series is called unconditionally convergent if every rearrangement of the series converges. A convergent series that is not unconditionally convergent is called conditionally convergent .   The key idea to understanding unconditional convergence lies in the observation that the problem with the alternating harmonic series was that it relied on cancellation of positive and negative terms to converge. In essence, we had that diverged and that also diverged.   A series is called absolutely convergent if converges.   We make this definition because of the following observation.    A series is absolutely convergent if and only if and , in which case .    Suppose is absolutely convergent, i.e. . Then every partial sum of positive terms satisfies , so the sequence of partial sums is a bounded increasing sequence and hence convergent. Similarly, noting that for negative terms , we have , so . Thus the sequence of partial sums of negative terms is a bounded decreasing sequence and hence convergent.  Suppose conversely that and . Then       If a series converges but is not absolutely convergent, then both and diverge.    The observation is that if a series converges, either and both converge or they both diverge. By , absolute convergence is equivalent to both converging, so since the series is not absolutely convergent we see that they must instead both diverge.     One loose way to think about what is going on is to note that if converges but is not absolutely convergent, then and , so . This intuition can be formalized into the following theorem.    Riemann Rearrangement Theorem   Let be a series.    A convergent series is absolutely convergent if and only if it is unconditionally convergent.    A conditionally convergent series can be rearranged to converge to any value, as well as to be divergent.      When can we say that a series with alternating terms converges?   Alternating Series Test   If is a decreasing sequence that converges to zero, then the alternating series converges.    Let be the -th partial sum. Define two subsequences by and . We claim that these are both monotonic sequences.  First, compute . By assumption is decreasing, so . Thus , so the subsequence is decreasing.  Similarly, compute . By assumption is decreasing, so . Thus , so the subsequence is decreasing.  We also note that for all , since . Thus is a decreasing sequence bounded below, so it converges to a number , and is a increasing sequence bounded above, so it converges to a number , and .  So what we have is the following picture:    n=10     L   U   u_${k}  l_${k}        Now we claim that . Suppose to the contrary that , and let . Then for some , we have that for all . However, and , so , contradicting the previous. So we have shown that .  Finally, we observe that every partial sum is either a or for some , so it must eventually be arbitrarily close to . Thus the alternating series converges to this number as well.    "
},
{
  "id": "sec-alternating-3",
  "level": "2",
  "url": "sec-alternating.html#sec-alternating-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "alternating harmonic series "
},
{
  "id": "prop-alt-harmonic",
  "level": "2",
  "url": "sec-alternating.html#prop-alt-harmonic",
  "type": "Proposition",
  "number": "1.5.1",
  "title": "",
  "body": "  The alternating harmonic series converges.    Let be the -th partial sum. Then   Note that the series converges to some number by e.g. the limit comparison test with the -series .  Now let be given. Choose such that  is even (so );   ; and   for all .  Now suppose . If is even, then . If is odd, then write for some . Note that , so . Then    "
},
{
  "id": "prop-alt-harmonic-value",
  "level": "2",
  "url": "sec-alternating.html#prop-alt-harmonic-value",
  "type": "Proposition",
  "number": "1.5.2",
  "title": "",
  "body": "       First recall that converges to a number .  Now consider the partial sum Then we see   Since we already know the alternating harmonic series converges, and we found a subsequence converging to , by the alternating harmonic series must also converge to .   "
},
{
  "id": "activity-alt-harmonic-rearranged",
  "level": "2",
  "url": "sec-alternating.html#activity-alt-harmonic-rearranged",
  "type": "Activity",
  "number": "1.5.3",
  "title": "",
  "body": "  Let be the sequence given by      Write the first 15 terms of the sequence .         Do you think the series converges? If so, to what?      Find an expression for , , and .     , , and .    "
},
{
  "id": "sec-alternating-8",
  "level": "2",
  "url": "sec-alternating.html#sec-alternating-8",
  "type": "Definition",
  "number": "1.5.4",
  "title": "",
  "body": " Let be a series. If is a bijection, then we call a rearrangement of the series.  "
},
{
  "id": "sec-alternating-9",
  "level": "2",
  "url": "sec-alternating.html#sec-alternating-9",
  "type": "Proposition",
  "number": "1.5.5",
  "title": "",
  "body": "  Let be the sequence given by . The series is a rearrangement of the alternating harmonic series and converges to .    Let be the -th partial sum. In , we deduced that . Similar to the proof of , we can get a common denominator and after some algebraic simplification observe . This series converges (e.g. by limit comparison to ), so by an argument analogous to the proof of , we can show this series converges.  We can also adapt the proof of to see what this converges to. We compute Note that , so we have . Since the series converges and this subsequence converges to , we have .   "
},
{
  "id": "sec-alternating-11",
  "level": "2",
  "url": "sec-alternating.html#sec-alternating-11",
  "type": "Definition",
  "number": "1.5.6",
  "title": "",
  "body": " A series is called unconditionally convergent if every rearrangement of the series converges. A convergent series that is not unconditionally convergent is called conditionally convergent .  "
},
{
  "id": "sec-alternating-13",
  "level": "2",
  "url": "sec-alternating.html#sec-alternating-13",
  "type": "Definition",
  "number": "1.5.7",
  "title": "",
  "body": " A series is called absolutely convergent if converges.  "
},
{
  "id": "thm-pos-neg",
  "level": "2",
  "url": "sec-alternating.html#thm-pos-neg",
  "type": "Theorem",
  "number": "1.5.8",
  "title": "",
  "body": "  A series is absolutely convergent if and only if and , in which case .    Suppose is absolutely convergent, i.e. . Then every partial sum of positive terms satisfies , so the sequence of partial sums is a bounded increasing sequence and hence convergent. Similarly, noting that for negative terms , we have , so . Thus the sequence of partial sums of negative terms is a bounded decreasing sequence and hence convergent.  Suppose conversely that and . Then    "
},
{
  "id": "cor-conditional-convergence",
  "level": "2",
  "url": "sec-alternating.html#cor-conditional-convergence",
  "type": "Corollary",
  "number": "1.5.9",
  "title": "",
  "body": "  If a series converges but is not absolutely convergent, then both and diverge.    The observation is that if a series converges, either and both converge or they both diverge. By , absolute convergence is equivalent to both converging, so since the series is not absolutely convergent we see that they must instead both diverge.   "
},
{
  "id": "sec-alternating-17",
  "level": "2",
  "url": "sec-alternating.html#sec-alternating-17",
  "type": "Remark",
  "number": "1.5.10",
  "title": "",
  "body": " One loose way to think about what is going on is to note that if converges but is not absolutely convergent, then and , so . This intuition can be formalized into the following theorem.  "
},
{
  "id": "thm-riemann-rearrangement",
  "level": "2",
  "url": "sec-alternating.html#thm-riemann-rearrangement",
  "type": "Theorem",
  "number": "1.5.11",
  "title": "Riemann Rearrangement Theorem.",
  "body": " Riemann Rearrangement Theorem   Let be a series.    A convergent series is absolutely convergent if and only if it is unconditionally convergent.    A conditionally convergent series can be rearranged to converge to any value, as well as to be divergent.     "
},
{
  "id": "thm-alt-series-test",
  "level": "2",
  "url": "sec-alternating.html#thm-alt-series-test",
  "type": "Theorem",
  "number": "1.5.12",
  "title": "Alternating Series Test.",
  "body": " Alternating Series Test   If is a decreasing sequence that converges to zero, then the alternating series converges.    Let be the -th partial sum. Define two subsequences by and . We claim that these are both monotonic sequences.  First, compute . By assumption is decreasing, so . Thus , so the subsequence is decreasing.  Similarly, compute . By assumption is decreasing, so . Thus , so the subsequence is decreasing.  We also note that for all , since . Thus is a decreasing sequence bounded below, so it converges to a number , and is a increasing sequence bounded above, so it converges to a number , and .  So what we have is the following picture:    n=10     L   U   u_${k}  l_${k}        Now we claim that . Suppose to the contrary that , and let . Then for some , we have that for all . However, and , so , contradicting the previous. So we have shown that .  Finally, we observe that every partial sum is either a or for some , so it must eventually be arbitrarily close to . Thus the alternating series converges to this number as well.   "
},
{
  "id": "sec-ratio-root",
  "level": "1",
  "url": "sec-ratio-root.html",
  "type": "Section",
  "number": "1.6",
  "title": "Ratio and Root Tests",
  "body": " Ratio and Root Tests  In we saw how comparing to another series that we know converges or diverges is a helpful technique. In this section, we introduce two tools for comparing to a geometric series without having to explicitly state what is in advance.   Consider the series . Note that we cannot use a direct or limit comparison to the geometric series .  However, one other way to characterize the geometric series is that the ratio between successive terms is . For this series, we have . Thus, we see that the ratio in these terms is approaching , just like a geometric series.  The key idea is that since the ratio is approaching , we can eventually ensure the ratio stays strictly less than and argue for convergence.    Ratio Test   Let be a series with for all . If the limit exists, set . Then   If , then the series converges absolutely.    If (or the limit is infinite), then the series diverges.       First Suppose . Then for some , we have for all . , so we have for all . Hence the terms do not approach zero, so the series diverges by .  Now suppose . Set , so that . Since , by the definition of the limit, there is a positive integer such that, whenever , .  Note that if , we have , and if , then . So in either case we obtain for all .  For , multiplying these bounds gives   Let be the -th partial sum . For ,we have   Thus the absolute partial sums are increasing and bounded, so they converge. Therefore, the original series converges absolutely.      Use the ratio test to determine if the following series converge or diverge.           Thus this series converges by the ratio test.            since this is the limit of a rational function with a higher degree denominator. Thus this series converges by the ratio test.            Thus this series diverges by the ratio test.     The ratio test relies on successive terms to behave geometrically. Some series can exhibit geometric series-like decay more broadly while successive terms are misbehaving.   Consider the series . Note that the terms of the series look like , so the series definitely feels geometric  However, if we try to compute ratios of successive terms, we have while . Thus the limit of ratios of successive terms does not exist.  Note instead that if we look at Since , we see that the terms approach , so the terms are eventually behaving like the geometric series .    Root Test   Let be a series, and set .   If , then the series converges absolutely.    If , then the series diverges.       The proof of this is similar to the proof of the ratio test, so we omit it here.    Determine if the following series converge or diverge.         Thus this series diverges by the root test.          Thus this series converges by the root test.          Thus this series diverges by the root test.      Any series whose convergence can be determined by the ratio test could also be shown to converge or diverge by the root test. So in a sense, the ratio test is redundant; however, in many situations the ratio test is easier to apply and compute the limit.    Note that both the ratio and root test are tests for absolute convergence. This means they cannot detect conditional convergence. For example, they are inconclusive on series like the alternating harmonic series .   "
},
{
  "id": "sec-ratio-root-3",
  "level": "2",
  "url": "sec-ratio-root.html#sec-ratio-root-3",
  "type": "Example",
  "number": "1.6.1",
  "title": "",
  "body": " Consider the series . Note that we cannot use a direct or limit comparison to the geometric series .  However, one other way to characterize the geometric series is that the ratio between successive terms is . For this series, we have . Thus, we see that the ratio in these terms is approaching , just like a geometric series.  The key idea is that since the ratio is approaching , we can eventually ensure the ratio stays strictly less than and argue for convergence.  "
},
{
  "id": "thm-ratio-test",
  "level": "2",
  "url": "sec-ratio-root.html#thm-ratio-test",
  "type": "Theorem",
  "number": "1.6.2",
  "title": "Ratio Test.",
  "body": " Ratio Test   Let be a series with for all . If the limit exists, set . Then   If , then the series converges absolutely.    If (or the limit is infinite), then the series diverges.       First Suppose . Then for some , we have for all . , so we have for all . Hence the terms do not approach zero, so the series diverges by .  Now suppose . Set , so that . Since , by the definition of the limit, there is a positive integer such that, whenever , .  Note that if , we have , and if , then . So in either case we obtain for all .  For , multiplying these bounds gives   Let be the -th partial sum . For ,we have   Thus the absolute partial sums are increasing and bounded, so they converge. Therefore, the original series converges absolutely.   "
},
{
  "id": "sec-ratio-root-5",
  "level": "2",
  "url": "sec-ratio-root.html#sec-ratio-root-5",
  "type": "Activity",
  "number": "1.6.3",
  "title": "",
  "body": "  Use the ratio test to determine if the following series converge or diverge.           Thus this series converges by the ratio test.            since this is the limit of a rational function with a higher degree denominator. Thus this series converges by the ratio test.            Thus this series diverges by the ratio test.    "
},
{
  "id": "sec-ratio-root-7",
  "level": "2",
  "url": "sec-ratio-root.html#sec-ratio-root-7",
  "type": "Example",
  "number": "1.6.4",
  "title": "",
  "body": " Consider the series . Note that the terms of the series look like , so the series definitely feels geometric  However, if we try to compute ratios of successive terms, we have while . Thus the limit of ratios of successive terms does not exist.  Note instead that if we look at Since , we see that the terms approach , so the terms are eventually behaving like the geometric series .  "
},
{
  "id": "thm-root-test",
  "level": "2",
  "url": "sec-ratio-root.html#thm-root-test",
  "type": "Theorem",
  "number": "1.6.5",
  "title": "Root Test.",
  "body": " Root Test   Let be a series, and set .   If , then the series converges absolutely.    If , then the series diverges.      "
},
{
  "id": "sec-ratio-root-10",
  "level": "2",
  "url": "sec-ratio-root.html#sec-ratio-root-10",
  "type": "Activity",
  "number": "1.6.6",
  "title": "",
  "body": "  Determine if the following series converge or diverge.         Thus this series diverges by the root test.          Thus this series converges by the root test.          Thus this series diverges by the root test.    "
},
{
  "id": "sec-ratio-root-11",
  "level": "2",
  "url": "sec-ratio-root.html#sec-ratio-root-11",
  "type": "Remark",
  "number": "1.6.7",
  "title": "",
  "body": " Any series whose convergence can be determined by the ratio test could also be shown to converge or diverge by the root test. So in a sense, the ratio test is redundant; however, in many situations the ratio test is easier to apply and compute the limit.  "
},
{
  "id": "sec-ratio-root-12",
  "level": "2",
  "url": "sec-ratio-root.html#sec-ratio-root-12",
  "type": "Remark",
  "number": "1.6.8",
  "title": "",
  "body": " Note that both the ratio and root test are tests for absolute convergence. This means they cannot detect conditional convergence. For example, they are inconclusive on series like the alternating harmonic series .  "
},
{
  "id": "sec-power-series",
  "level": "1",
  "url": "sec-power-series.html",
  "type": "Section",
  "number": "1.7",
  "title": "Power Series",
  "body": " Power Series    Consider the function .     Find a linear approximation to at .    should satisfy and           Find a quadratic approximation to at .    should satisfy                 Find a degree 3 approximation to at .    should satisfy                  Evaluate your three approximations at . How do they compare to ?      Find a degree approximation to at .           Plot your degree approximation in Desmos alongside the function . Add a slider and observe what happens as increases?       Let be -times differentiable at . The Taylor polynomial of degree at is the polynomial      By construction, if is the degree Taylor polynomial for at , then for all .     A power series is a function of the form for some real numbers and . That is, is defined to be the value that the series converges to where it converges, and is undefined elsewhere.      Show that the power series converges everywhere, i.e. for every value of .    We apply the ratio test. Compute Since this limit is for all values of , this series converges for all (i.e. it converges everywhere).      Determine where the power series converges.    We apply the ratio test. Compute Thus by the ratio test we know the series converges when and diverges when . Since the series diverges, and the series also diverges, the power series converges precisely on the interval .      Determine where the power series converges.    We apply the ratio test. Compute Thus by the ratio test we know the series converges when , i.e. on and diverges when . Since the series diverges, and the series also diverges, the power series converges precisely on the interval .      Let be a power series. Then either   The series converges only at     The series converges everywhere    There exists such that the series converges absolutely on the open interval and diverges on .       This follows from below. Let . Note that . If the series converges only at . If , then guarantees convergence everywhere. Finally, assume . Then by the series converges absolutely on the interval . Moreover, by construction if the series converges at some point , then , a contradiction; and similarly, if it converges at some point , then by it converges at a point larger than , producing the same contradiction. So the series must diverge on       For a power series , the maximum interval on which it converges is called the interval of convergence . Since by this interval is symmetric about of length , is called the radius of convergence .      Let be a power series. If the series converges at , then it converges absolutely on the interval , i.e. at all points closer to than is.    By making a substitution , we may assume without loss of generality that . Assume further without loss of generality that , and let be given. By the root test, since converges, we must have (since if bigger than 1, the series would diverge by the root test). Then we compute Thus we see by the root test that converges absolutely.     Note that provides no information about convergence at the endpoints of the interval of convergence. These must each be checked individually.     Find the interval of convergence for each of the following power series.      .    Using the ratio test, so the series converges when . At the right endpoint the series simplifies to a harmonic series, while at the left endpoint it simplifies to an alternating harmonic series, so the interval of convergence is .       .    Applying the ratio test, we see that the series converges on . At we get a divergent -series, while the alternating series test provides convergence at , so the interval of convergence is .       .          The following is incredibly useful.    Let be a power series that converges on for some . Then            and these series both also converge on .      Let      Compute .           Compute .          "
},
{
  "id": "sec-power-series-2",
  "level": "2",
  "url": "sec-power-series.html#sec-power-series-2",
  "type": "Activity",
  "number": "1.7.1",
  "title": "",
  "body": "  Consider the function .     Find a linear approximation to at .    should satisfy and           Find a quadratic approximation to at .    should satisfy                 Find a degree 3 approximation to at .    should satisfy                  Evaluate your three approximations at . How do they compare to ?      Find a degree approximation to at .           Plot your degree approximation in Desmos alongside the function . Add a slider and observe what happens as increases?    "
},
{
  "id": "def-Taylor-polynomial",
  "level": "2",
  "url": "sec-power-series.html#def-Taylor-polynomial",
  "type": "Definition",
  "number": "1.7.2",
  "title": "",
  "body": "  Let be -times differentiable at . The Taylor polynomial of degree at is the polynomial    "
},
{
  "id": "sec-power-series-4",
  "level": "2",
  "url": "sec-power-series.html#sec-power-series-4",
  "type": "Observation",
  "number": "1.7.3",
  "title": "",
  "body": " By construction, if is the degree Taylor polynomial for at , then for all .  "
},
{
  "id": "def-power-series",
  "level": "2",
  "url": "sec-power-series.html#def-power-series",
  "type": "Definition",
  "number": "1.7.4",
  "title": "",
  "body": "  A power series is a function of the form for some real numbers and . That is, is defined to be the value that the series converges to where it converges, and is undefined elsewhere.   "
},
{
  "id": "sec-power-series-6",
  "level": "2",
  "url": "sec-power-series.html#sec-power-series-6",
  "type": "Activity",
  "number": "1.7.5",
  "title": "",
  "body": "  Show that the power series converges everywhere, i.e. for every value of .    We apply the ratio test. Compute Since this limit is for all values of , this series converges for all (i.e. it converges everywhere).   "
},
{
  "id": "sec-power-series-7",
  "level": "2",
  "url": "sec-power-series.html#sec-power-series-7",
  "type": "Activity",
  "number": "1.7.6",
  "title": "",
  "body": "  Determine where the power series converges.    We apply the ratio test. Compute Thus by the ratio test we know the series converges when and diverges when . Since the series diverges, and the series also diverges, the power series converges precisely on the interval .   "
},
{
  "id": "sec-power-series-8",
  "level": "2",
  "url": "sec-power-series.html#sec-power-series-8",
  "type": "Activity",
  "number": "1.7.7",
  "title": "",
  "body": "  Determine where the power series converges.    We apply the ratio test. Compute Thus by the ratio test we know the series converges when , i.e. on and diverges when . Since the series diverges, and the series also diverges, the power series converges precisely on the interval .   "
},
{
  "id": "thm-radius-convergence",
  "level": "2",
  "url": "sec-power-series.html#thm-radius-convergence",
  "type": "Theorem",
  "number": "1.7.8",
  "title": "",
  "body": "  Let be a power series. Then either   The series converges only at     The series converges everywhere    There exists such that the series converges absolutely on the open interval and diverges on .       This follows from below. Let . Note that . If the series converges only at . If , then guarantees convergence everywhere. Finally, assume . Then by the series converges absolutely on the interval . Moreover, by construction if the series converges at some point , then , a contradiction; and similarly, if it converges at some point , then by it converges at a point larger than , producing the same contradiction. So the series must diverge on    "
},
{
  "id": "def-interval-convergence",
  "level": "2",
  "url": "sec-power-series.html#def-interval-convergence",
  "type": "Definition",
  "number": "1.7.9",
  "title": "",
  "body": "  For a power series , the maximum interval on which it converges is called the interval of convergence . Since by this interval is symmetric about of length , is called the radius of convergence .   "
},
{
  "id": "lem-interval-convergence",
  "level": "2",
  "url": "sec-power-series.html#lem-interval-convergence",
  "type": "Lemma",
  "number": "1.7.10",
  "title": "",
  "body": "  Let be a power series. If the series converges at , then it converges absolutely on the interval , i.e. at all points closer to than is.    By making a substitution , we may assume without loss of generality that . Assume further without loss of generality that , and let be given. By the root test, since converges, we must have (since if bigger than 1, the series would diverge by the root test). Then we compute Thus we see by the root test that converges absolutely.   "
},
{
  "id": "sec-power-series-12",
  "level": "2",
  "url": "sec-power-series.html#sec-power-series-12",
  "type": "Remark",
  "number": "1.7.11",
  "title": "",
  "body": " Note that provides no information about convergence at the endpoints of the interval of convergence. These must each be checked individually.  "
},
{
  "id": "sec-power-series-13",
  "level": "2",
  "url": "sec-power-series.html#sec-power-series-13",
  "type": "Activity",
  "number": "1.7.12",
  "title": "",
  "body": "  Find the interval of convergence for each of the following power series.      .    Using the ratio test, so the series converges when . At the right endpoint the series simplifies to a harmonic series, while at the left endpoint it simplifies to an alternating harmonic series, so the interval of convergence is .       .    Applying the ratio test, we see that the series converges on . At we get a divergent -series, while the alternating series test provides convergence at , so the interval of convergence is .       .         "
},
{
  "id": "thm-power-series-diff-integral",
  "level": "2",
  "url": "sec-power-series.html#thm-power-series-diff-integral",
  "type": "Theorem",
  "number": "1.7.13",
  "title": "",
  "body": "  Let be a power series that converges on for some . Then            and these series both also converge on .   "
},
{
  "id": "sec-power-series-16",
  "level": "2",
  "url": "sec-power-series.html#sec-power-series-16",
  "type": "Activity",
  "number": "1.7.14",
  "title": "",
  "body": "  Let      Compute .           Compute .         "
},
{
  "id": "sec-Taylor-series",
  "level": "1",
  "url": "sec-Taylor-series.html",
  "type": "Section",
  "number": "1.8",
  "title": "Taylor Series",
  "body": " Taylor Series  We have seen that power series can be useful, and that we can determine where they converge. However, a more difficult question in general is determining what they converge to .   Consider the power series . Note that for , then is a geometric series, so . In other words, on the interval of convergence we have .  Note that we can easily compute the derivatives of at using : . As a consequence, the Taylor polynomials are .     If is infinitely differentiable, then the Taylor series for centered at is .  If a function is equal to its Taylor series near a point, it is called analytic .     Not every infintely differentiable function is analytic, but it turns out the common ones we work with are.     Determine the Taylor series for centered at .           Determine the Taylor series for centered at .           Determine the Taylor series for centered at .          Knowing these Taylor series is very useful. For example, we may easily compute This is much easier than the traditional geometric argument.     Compute .          We can generate new Taylor series from ones we already know this way. For example, since we know , then .     Use Taylor series to compute .          Power series form a powerful technique for solving differential equations. For example, consider the differential equation , i.e. is a function of that is its own derivative.  If we assume is analytic and write , then Then we see that a solution to this is exactly when for all , i.e. . Then the solutions to the differential equation are .   "
},
{
  "id": "sec-Taylor-series-3",
  "level": "2",
  "url": "sec-Taylor-series.html#sec-Taylor-series-3",
  "type": "Example",
  "number": "1.8.1",
  "title": "",
  "body": " Consider the power series . Note that for , then is a geometric series, so . In other words, on the interval of convergence we have .  Note that we can easily compute the derivatives of at using : . As a consequence, the Taylor polynomials are .  "
},
{
  "id": "def-taylor-series",
  "level": "2",
  "url": "sec-Taylor-series.html#def-taylor-series",
  "type": "Definition",
  "number": "1.8.2",
  "title": "",
  "body": "  If is infinitely differentiable, then the Taylor series for centered at is .  If a function is equal to its Taylor series near a point, it is called analytic .   "
},
{
  "id": "sec-Taylor-series-5",
  "level": "2",
  "url": "sec-Taylor-series.html#sec-Taylor-series-5",
  "type": "Remark",
  "number": "1.8.3",
  "title": "",
  "body": " Not every infintely differentiable function is analytic, but it turns out the common ones we work with are.  "
},
{
  "id": "sec-Taylor-series-6",
  "level": "2",
  "url": "sec-Taylor-series.html#sec-Taylor-series-6",
  "type": "Activity",
  "number": "1.8.4",
  "title": "",
  "body": "  Determine the Taylor series for centered at .        "
},
{
  "id": "sec-Taylor-series-7",
  "level": "2",
  "url": "sec-Taylor-series.html#sec-Taylor-series-7",
  "type": "Activity",
  "number": "1.8.5",
  "title": "",
  "body": "  Determine the Taylor series for centered at .        "
},
{
  "id": "sec-Taylor-series-8",
  "level": "2",
  "url": "sec-Taylor-series.html#sec-Taylor-series-8",
  "type": "Activity",
  "number": "1.8.6",
  "title": "",
  "body": "  Determine the Taylor series for centered at .        "
},
{
  "id": "sec-Taylor-series-9",
  "level": "2",
  "url": "sec-Taylor-series.html#sec-Taylor-series-9",
  "type": "Example",
  "number": "1.8.7",
  "title": "",
  "body": " Knowing these Taylor series is very useful. For example, we may easily compute This is much easier than the traditional geometric argument.  "
},
{
  "id": "sec-Taylor-series-10",
  "level": "2",
  "url": "sec-Taylor-series.html#sec-Taylor-series-10",
  "type": "Activity",
  "number": "1.8.8",
  "title": "",
  "body": "  Compute .        "
},
{
  "id": "sec-Taylor-series-11",
  "level": "2",
  "url": "sec-Taylor-series.html#sec-Taylor-series-11",
  "type": "Example",
  "number": "1.8.9",
  "title": "",
  "body": " We can generate new Taylor series from ones we already know this way. For example, since we know , then .  "
},
{
  "id": "sec-Taylor-series-12",
  "level": "2",
  "url": "sec-Taylor-series.html#sec-Taylor-series-12",
  "type": "Activity",
  "number": "1.8.10",
  "title": "",
  "body": "  Use Taylor series to compute .        "
},
{
  "id": "sec-Taylor-series-13",
  "level": "2",
  "url": "sec-Taylor-series.html#sec-Taylor-series-13",
  "type": "Example",
  "number": "1.8.11",
  "title": "",
  "body": " Power series form a powerful technique for solving differential equations. For example, consider the differential equation , i.e. is a function of that is its own derivative.  If we assume is analytic and write , then Then we see that a solution to this is exactly when for all , i.e. . Then the solutions to the differential equation are .  "
},
{
  "id": "sec-vector-valued-functions",
  "level": "1",
  "url": "sec-vector-valued-functions.html",
  "type": "Section",
  "number": "2.1",
  "title": "Vector-Valued Functions",
  "body": " Vector-Valued Functions  In your previous math courses, you have been learning about functions whose domain and codomain are (subsets of) the real numbers. Symbolically, we represent this for a function as . There are many applications, such as studying motion of an object over time, where we want to map an input variable (e.g. time) to a point (or vector) in 2 or 3 dimensional space.     Euclidean -space , denoted , is the set consisting of all -dimensional points (or -vectors) of real numbers.     is the set of all points in the usual plane, and is the set of all points in 3-space.     A function for some is called a vector-valued function .     Consider given by .   Now consider given by .   We say that and are two different parameterizations of the circle .    Sometimes we think about the output of a vector-valued function as a vector, and sometimes as a point (namely the head of the output vector whose tail is at the origin)   We often use vector-valued functions in the context of motion of an object. For example, the path of a projectile launched with an inital speed of at an angle is where is the gravitational constant.    A vector-valued function can also be described by the parametric equations       The parametric equations describe the usual parameterization of the unit circle.     Find a parameterization of the ellipse     Adapt the usual parameterization of the unit circle.          It is straightforward to parameterize a function , namely by the curve .     Find a parameterization of the curve .           Find a parameterization of the polar curve .           Find a parameterization of the line from the point to the point .         "
},
{
  "id": "def-Rn",
  "level": "2",
  "url": "sec-vector-valued-functions.html#def-Rn",
  "type": "Definition",
  "number": "2.1.1",
  "title": "",
  "body": "   Euclidean -space , denoted , is the set consisting of all -dimensional points (or -vectors) of real numbers.   "
},
{
  "id": "sec-vector-valued-functions-4",
  "level": "2",
  "url": "sec-vector-valued-functions.html#sec-vector-valued-functions-4",
  "type": "Example",
  "number": "2.1.2",
  "title": "",
  "body": " is the set of all points in the usual plane, and is the set of all points in 3-space.  "
},
{
  "id": "def-vector-valued-function",
  "level": "2",
  "url": "sec-vector-valued-functions.html#def-vector-valued-function",
  "type": "Definition",
  "number": "2.1.3",
  "title": "",
  "body": "  A function for some is called a vector-valued function .   "
},
{
  "id": "sec-vector-valued-functions-6",
  "level": "2",
  "url": "sec-vector-valued-functions.html#sec-vector-valued-functions-6",
  "type": "Example",
  "number": "2.1.4",
  "title": "",
  "body": " Consider given by .   Now consider given by .   We say that and are two different parameterizations of the circle .  "
},
{
  "id": "sec-vector-valued-functions-7",
  "level": "2",
  "url": "sec-vector-valued-functions.html#sec-vector-valued-functions-7",
  "type": "Remark",
  "number": "2.1.5",
  "title": "",
  "body": " Sometimes we think about the output of a vector-valued function as a vector, and sometimes as a point (namely the head of the output vector whose tail is at the origin)  "
},
{
  "id": "def-parametric-eq",
  "level": "2",
  "url": "sec-vector-valued-functions.html#def-parametric-eq",
  "type": "Definition",
  "number": "2.1.6",
  "title": "",
  "body": "  A vector-valued function can also be described by the parametric equations     "
},
{
  "id": "sec-vector-valued-functions-10",
  "level": "2",
  "url": "sec-vector-valued-functions.html#sec-vector-valued-functions-10",
  "type": "Example",
  "number": "2.1.7",
  "title": "",
  "body": " The parametric equations describe the usual parameterization of the unit circle.  "
},
{
  "id": "sec-vector-valued-functions-11",
  "level": "2",
  "url": "sec-vector-valued-functions.html#sec-vector-valued-functions-11",
  "type": "Activity",
  "number": "2.1.8",
  "title": "",
  "body": "  Find a parameterization of the ellipse     Adapt the usual parameterization of the unit circle.        "
},
{
  "id": "sec-vector-valued-functions-12",
  "level": "2",
  "url": "sec-vector-valued-functions.html#sec-vector-valued-functions-12",
  "type": "Observation",
  "number": "2.1.9",
  "title": "",
  "body": " It is straightforward to parameterize a function , namely by the curve .  "
},
{
  "id": "sec-vector-valued-functions-13",
  "level": "2",
  "url": "sec-vector-valued-functions.html#sec-vector-valued-functions-13",
  "type": "Activity",
  "number": "2.1.10",
  "title": "",
  "body": "  Find a parameterization of the curve .        "
},
{
  "id": "sec-vector-valued-functions-14",
  "level": "2",
  "url": "sec-vector-valued-functions.html#sec-vector-valued-functions-14",
  "type": "Activity",
  "number": "2.1.11",
  "title": "",
  "body": "  Find a parameterization of the polar curve .        "
},
{
  "id": "sec-vector-valued-functions-15",
  "level": "2",
  "url": "sec-vector-valued-functions.html#sec-vector-valued-functions-15",
  "type": "Activity",
  "number": "2.1.12",
  "title": "",
  "body": "  Find a parameterization of the line from the point to the point .        "
},
{
  "id": "sec-tangent-vectors",
  "level": "1",
  "url": "sec-tangent-vectors.html",
  "type": "Section",
  "number": "2.2",
  "title": "Tangent Vectors",
  "body": " Tangent Vectors  Given a curve , we can plot a secant vector by computing for some real number .     a = 0.5  b = 1  r(t)=(t^3-2*t,2*t^2)     \\vec{r}(${a})  \\vec{r}(${b})       A secant vector to a parametric curve  Intuitively, we might consider constructing a tangent vector through some sort of limiting process as .  Recall the definition of a limit from single variable calculus:    Let be a real-valued function defined on an open interval near a point (except possibly at ). Then we say that if for every , there exists such that .    In other words, means that for every choice of , we can ensure that is within of by choosing a sufficiently small interval around .  To adapt this to vector valued functions, we simply need to make precise what it means to be within of a vector .    Let , and let . Then we set , i.e. so that is the set of all points in that are within of the point .      Let be a vector-valued function defined on an open interval near a point (except possibly at ). Then we say that if for every , there exists such that .    While conceptually nice, this definition is difficult to work with in practice. Fortunately, we are able to leverage what we know about single variable limits.    Let be a vector valued function. Then when all of these limits exist.    With this in hand, we can now return to our idea of a tangent vector.    Let be a vector-valued function. The tangent vector to is the limit .  When represents the position of an object, the tangent vector is also called the velocity (vector) . Its magnitude, is called speed .    An immediate consequence of is    If , then .      Find the tangent vector to each of the following curves.                                          Find a (vector) equation of the tangent line to the curve at the point .         Because derivatives can be computed component-wise, our usual derivative rules translate to the vector context in a straightforward way.    Let be a differentiable real-valued function of a real variable . Let and be differentiable vector-valued functions of the real variable . Then   Sum Rule       Scalar Multiplication Product Rule       Dot Product Rule       Cross Product Rule       Chain Rule          "
},
{
  "id": "sec-tangent-vectors-2",
  "level": "2",
  "url": "sec-tangent-vectors.html#sec-tangent-vectors-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "tangent vector "
},
{
  "id": "def-limit",
  "level": "2",
  "url": "sec-tangent-vectors.html#def-limit",
  "type": "Definition",
  "number": "2.2.2",
  "title": "",
  "body": "  Let be a real-valued function defined on an open interval near a point (except possibly at ). Then we say that if for every , there exists such that .   "
},
{
  "id": "sec-tangent-vectors-7",
  "level": "2",
  "url": "sec-tangent-vectors.html#sec-tangent-vectors-7",
  "type": "Definition",
  "number": "2.2.3",
  "title": "",
  "body": "  Let , and let . Then we set , i.e. so that is the set of all points in that are within of the point .   "
},
{
  "id": "def-limit-vector",
  "level": "2",
  "url": "sec-tangent-vectors.html#def-limit-vector",
  "type": "Definition",
  "number": "2.2.4",
  "title": "",
  "body": "  Let be a vector-valued function defined on an open interval near a point (except possibly at ). Then we say that if for every , there exists such that .   "
},
{
  "id": "prop-limit-component",
  "level": "2",
  "url": "sec-tangent-vectors.html#prop-limit-component",
  "type": "Proposition",
  "number": "2.2.5",
  "title": "",
  "body": "  Let be a vector valued function. Then when all of these limits exist.   "
},
{
  "id": "def-tangent-vector",
  "level": "2",
  "url": "sec-tangent-vectors.html#def-tangent-vector",
  "type": "Definition",
  "number": "2.2.6",
  "title": "",
  "body": "  Let be a vector-valued function. The tangent vector to is the limit .  When represents the position of an object, the tangent vector is also called the velocity (vector) . Its magnitude, is called speed .   "
},
{
  "id": "sec-tangent-vectors-14",
  "level": "2",
  "url": "sec-tangent-vectors.html#sec-tangent-vectors-14",
  "type": "Proposition",
  "number": "2.2.7",
  "title": "",
  "body": "  If , then .   "
},
{
  "id": "sec-tangent-vectors-15",
  "level": "2",
  "url": "sec-tangent-vectors.html#sec-tangent-vectors-15",
  "type": "Activity",
  "number": "2.2.8",
  "title": "",
  "body": "  Find the tangent vector to each of the following curves.                                       "
},
{
  "id": "sec-tangent-vectors-16",
  "level": "2",
  "url": "sec-tangent-vectors.html#sec-tangent-vectors-16",
  "type": "Activity",
  "number": "2.2.9",
  "title": "",
  "body": "  Find a (vector) equation of the tangent line to the curve at the point .        "
},
{
  "id": "sec-tangent-vectors-18",
  "level": "2",
  "url": "sec-tangent-vectors.html#sec-tangent-vectors-18",
  "type": "Fact",
  "number": "2.2.10",
  "title": "",
  "body": "  Let be a differentiable real-valued function of a real variable . Let and be differentiable vector-valued functions of the real variable . Then   Sum Rule       Scalar Multiplication Product Rule       Dot Product Rule       Cross Product Rule       Chain Rule         "
},
{
  "id": "sec-arclength",
  "level": "1",
  "url": "sec-arclength.html",
  "type": "Section",
  "number": "2.3",
  "title": "Arclength",
  "body": " Arclength  Suppose we are given a curve on the time interval . How can we figure out how long this curve is?    Consider the line .     How long is the line segment between and ?           How long is the line segment between and ?           Can you express this length in terms of and ?            Now consider the curve .     a = 0.5  b = 1  r(t)=(t^3-2*t,2*t^2)     \\vec{r}(${a})  \\vec{r}(${b})         Estimate the length of the curve between and .           How might we make this estimate more accurate?     Now, lets consider a curve , and add up approximate arclengths      alignments = [\"northwest\",\"northwest\",\"northwest\",\"northwest\",\"north\",\"northeast\",\"northeast\",\"east\",\"southeast\"]  t = [0,0.5,1,1.5,2,2.5,3,3.5,4]  r(t)=(-(t^2\/15+2)*cos(t),(1.5-t\/12)*sin(t))     \\vec{r}(t_${i})    \\vec{r}(t_${8})       A curve subdivided into 8 time intervals, with vectors approximating the arclength.    So our arclength is approximated by , which we might write more generally as .  Observing that this is almost a difference quotient, we may rewrite and then apply the mean value theorem: . Then, taking a limit as the size of the time intervals goes to zero, we have .    Let be a differentiable vector-valued function. Then the arclength of on the interval is . In other words, the distance traveled is the integral of speed over time.      For a fixed positive number , find the length of the curve on the interval .    Compute , so . Then .      For a fixed vectors and , find the length of the line on the interval .    Observe , so .      The astroid curve, for a fixed value , is parameterized by on the interval (pictured below for ).     a = 2  r(t)=(a*(cos(t))^3,a*(sin(t))^3)         Find the length of the astroid curve in terms of .    Compute , so . Then .      Find the arclength of . on the interval     Compute , so . Then .    This last example has the special property that it is parameterized by arc length ; that is, an object on that path moves with unit speed, and thus its arc length is simply the time traveled.    Let be a differentiable vector-valued function. Set . Then is an increasing function, and hence invertible; and setting , the curve is parameterized by arc length.    Let , so . Note that by the Fundamental Theorem of Calculus. Then , so differentiating gives . Thus we must have , and so . Thus is parameterized according to arc length.      Find the arc length parameterization of the curve     Compute , so . Then is the arc length parameterization.     It is usually difficult (or impossible) to explicitly write down a parameterization by arc length, but it is a useful theoretical tool.   "
},
{
  "id": "sec-arclength-3",
  "level": "2",
  "url": "sec-arclength.html#sec-arclength-3",
  "type": "Activity",
  "number": "2.3.1",
  "title": "",
  "body": "  Consider the line .     How long is the line segment between and ?           How long is the line segment between and ?           Can you express this length in terms of and ?         "
},
{
  "id": "sec-arclength-4",
  "level": "2",
  "url": "sec-arclength.html#sec-arclength-4",
  "type": "Activity",
  "number": "2.3.2",
  "title": "",
  "body": "  Now consider the curve .     a = 0.5  b = 1  r(t)=(t^3-2*t,2*t^2)     \\vec{r}(${a})  \\vec{r}(${b})         Estimate the length of the curve between and .           How might we make this estimate more accurate?    "
},
{
  "id": "sec-arclength-6",
  "level": "2",
  "url": "sec-arclength.html#sec-arclength-6",
  "type": "Figure",
  "number": "2.3.3",
  "title": "",
  "body": "    alignments = [\"northwest\",\"northwest\",\"northwest\",\"northwest\",\"north\",\"northeast\",\"northeast\",\"east\",\"southeast\"]  t = [0,0.5,1,1.5,2,2.5,3,3.5,4]  r(t)=(-(t^2\/15+2)*cos(t),(1.5-t\/12)*sin(t))     \\vec{r}(t_${i})    \\vec{r}(t_${8})       A curve subdivided into 8 time intervals, with vectors approximating the arclength.   "
},
{
  "id": "def-arclength",
  "level": "2",
  "url": "sec-arclength.html#def-arclength",
  "type": "Definition",
  "number": "2.3.4",
  "title": "",
  "body": "  Let be a differentiable vector-valued function. Then the arclength of on the interval is . In other words, the distance traveled is the integral of speed over time.   "
},
{
  "id": "sec-arclength-10",
  "level": "2",
  "url": "sec-arclength.html#sec-arclength-10",
  "type": "Activity",
  "number": "2.3.5",
  "title": "",
  "body": "  For a fixed positive number , find the length of the curve on the interval .    Compute , so . Then .   "
},
{
  "id": "sec-arclength-11",
  "level": "2",
  "url": "sec-arclength.html#sec-arclength-11",
  "type": "Activity",
  "number": "2.3.6",
  "title": "",
  "body": "  For a fixed vectors and , find the length of the line on the interval .    Observe , so .   "
},
{
  "id": "sec-arclength-12",
  "level": "2",
  "url": "sec-arclength.html#sec-arclength-12",
  "type": "Activity",
  "number": "2.3.7",
  "title": "",
  "body": "  The astroid curve, for a fixed value , is parameterized by on the interval (pictured below for ).     a = 2  r(t)=(a*(cos(t))^3,a*(sin(t))^3)         Find the length of the astroid curve in terms of .    Compute , so . Then .   "
},
{
  "id": "sec-arclength-13",
  "level": "2",
  "url": "sec-arclength.html#sec-arclength-13",
  "type": "Activity",
  "number": "2.3.8",
  "title": "",
  "body": "  Find the arclength of . on the interval     Compute , so . Then .   "
},
{
  "id": "sec-arclength-14",
  "level": "2",
  "url": "sec-arclength.html#sec-arclength-14",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "parameterized by arc length "
},
{
  "id": "sec-arclength-15",
  "level": "2",
  "url": "sec-arclength.html#sec-arclength-15",
  "type": "Theorem",
  "number": "2.3.9",
  "title": "",
  "body": "  Let be a differentiable vector-valued function. Set . Then is an increasing function, and hence invertible; and setting , the curve is parameterized by arc length.    Let , so . Note that by the Fundamental Theorem of Calculus. Then , so differentiating gives . Thus we must have , and so . Thus is parameterized according to arc length.   "
},
{
  "id": "sec-arclength-16",
  "level": "2",
  "url": "sec-arclength.html#sec-arclength-16",
  "type": "Activity",
  "number": "2.3.10",
  "title": "",
  "body": "  Find the arc length parameterization of the curve     Compute , so . Then is the arc length parameterization.   "
},
{
  "id": "sec-arclength-17",
  "level": "2",
  "url": "sec-arclength.html#sec-arclength-17",
  "type": "Remark",
  "number": "2.3.11",
  "title": "",
  "body": " It is usually difficult (or impossible) to explicitly write down a parameterization by arc length, but it is a useful theoretical tool.  "
},
{
  "id": "sec-TNB",
  "level": "1",
  "url": "sec-TNB.html",
  "type": "Section",
  "number": "2.4",
  "title": "The TNB Frame",
  "body": " The TNB Frame  A curve is often used to represent the path of an object. In applications, we often want to know things about the objects motion from the perspective of the object, such as: what direction is it traveling? How is it turning? How is it rotating?  To answer these kinds of questions we will develop what is called the TNB frame .    The unit tangent vector  is given by .      The unit normal vector  is given by .    From the definitions, it is immediate that and are unit vectors, and that is tangent to the curve.  To see that is actually normal , note that , so differentiating we have . In otherwords, is orthogonal to , so since and are parallel, and are orthogonal as well.    For the curve , compute the unit tangent and unit normal vectors.     . This is already a unit vector, so . We compute . This is also already a unit vector, so .      For the curve , compute the unit tangent and unit normal vectors.    Compute . Then . So . Now we compute and . Then .    To describe any point in , we need 3 directions (like , , and ). So in addition to and , we need a third vector.    The unit binormal vector  is given by .      The vectors , , and form an orthonormal frame ; that is, they are each orthogonal to each other and are each unit vectors.    We previously saw that and are unit vectors which are orthogonal to each other. Then by , is also a unit vector, and since it is a cross product of and it is orthogonal to both of those vectors by construction.      For the curve , compute the unit binormal vector.    Above we computed . Then .      For the curve , compute the unit binormal vector.    Above we computed . Then       The vectors , , and are called the TNB frame or the Frenet frame .    Suppose now that our curve is parameterized by arclength (so that it moves with unit speed). Then , so we have .    Let be a curve parameterized by arclength. The Frenet-Serret formulas describe the derivatives of , , and in the TNB frame. There exist constants and such that .    Set . Then by definition of , we have , so we see .  Now we consider , which is a unit vector orthogonal to both and . As a unit vector, we have . Differentiating yields , so we see that . Next, since and are orthogonal, we have . Differentiating this yields . Thus we see that is orthogonal to both and , so it must be parallel to . So we define , and we thus have .  Finally we consider , which is a unit vector orthogonal to both and . As a unit vector, we have . Differentiating yields , so we see that . Next, since and are orthogonal, we have . Differentiating this yields . Now, since and are orthogonal, we have . Differentiating this yields . Therefore we see      is called the curvature and is called the torsion . We will study these more in the next section.   "
},
{
  "id": "sec-TNB-3",
  "level": "2",
  "url": "sec-TNB.html#sec-TNB-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "TNB frame "
},
{
  "id": "def-T",
  "level": "2",
  "url": "sec-TNB.html#def-T",
  "type": "Definition",
  "number": "2.4.1",
  "title": "",
  "body": "  The unit tangent vector  is given by .   "
},
{
  "id": "def-N",
  "level": "2",
  "url": "sec-TNB.html#def-N",
  "type": "Definition",
  "number": "2.4.2",
  "title": "",
  "body": "  The unit normal vector  is given by .   "
},
{
  "id": "sec-TNB-8",
  "level": "2",
  "url": "sec-TNB.html#sec-TNB-8",
  "type": "Activity",
  "number": "2.4.3",
  "title": "",
  "body": "  For the curve , compute the unit tangent and unit normal vectors.     . This is already a unit vector, so . We compute . This is also already a unit vector, so .   "
},
{
  "id": "sec-TNB-9",
  "level": "2",
  "url": "sec-TNB.html#sec-TNB-9",
  "type": "Activity",
  "number": "2.4.4",
  "title": "",
  "body": "  For the curve , compute the unit tangent and unit normal vectors.    Compute . Then . So . Now we compute and . Then .   "
},
{
  "id": "def-B",
  "level": "2",
  "url": "sec-TNB.html#def-B",
  "type": "Definition",
  "number": "2.4.5",
  "title": "",
  "body": "  The unit binormal vector  is given by .   "
},
{
  "id": "thm-TNB-orthonormal",
  "level": "2",
  "url": "sec-TNB.html#thm-TNB-orthonormal",
  "type": "Theorem",
  "number": "2.4.6",
  "title": "",
  "body": "  The vectors , , and form an orthonormal frame ; that is, they are each orthogonal to each other and are each unit vectors.    We previously saw that and are unit vectors which are orthogonal to each other. Then by , is also a unit vector, and since it is a cross product of and it is orthogonal to both of those vectors by construction.   "
},
{
  "id": "sec-TNB-13",
  "level": "2",
  "url": "sec-TNB.html#sec-TNB-13",
  "type": "Activity",
  "number": "2.4.7",
  "title": "",
  "body": "  For the curve , compute the unit binormal vector.    Above we computed . Then .   "
},
{
  "id": "sec-TNB-14",
  "level": "2",
  "url": "sec-TNB.html#sec-TNB-14",
  "type": "Activity",
  "number": "2.4.8",
  "title": "",
  "body": "  For the curve , compute the unit binormal vector.    Above we computed . Then    "
},
{
  "id": "def-TNB",
  "level": "2",
  "url": "sec-TNB.html#def-TNB",
  "type": "Definition",
  "number": "2.4.9",
  "title": "",
  "body": "  The vectors , , and are called the TNB frame or the Frenet frame .   "
},
{
  "id": "sec-TNB-17",
  "level": "2",
  "url": "sec-TNB.html#sec-TNB-17",
  "type": "Theorem",
  "number": "2.4.10",
  "title": "",
  "body": "  Let be a curve parameterized by arclength. The Frenet-Serret formulas describe the derivatives of , , and in the TNB frame. There exist constants and such that .    Set . Then by definition of , we have , so we see .  Now we consider , which is a unit vector orthogonal to both and . As a unit vector, we have . Differentiating yields , so we see that . Next, since and are orthogonal, we have . Differentiating this yields . Thus we see that is orthogonal to both and , so it must be parallel to . So we define , and we thus have .  Finally we consider , which is a unit vector orthogonal to both and . As a unit vector, we have . Differentiating yields , so we see that . Next, since and are orthogonal, we have . Differentiating this yields . Now, since and are orthogonal, we have . Differentiating this yields . Therefore we see    "
},
{
  "id": "sec-TNB-18",
  "level": "2",
  "url": "sec-TNB.html#sec-TNB-18",
  "type": "Remark",
  "number": "2.4.11",
  "title": "",
  "body": " is called the curvature and is called the torsion . We will study these more in the next section.  "
},
{
  "id": "sec-curvature",
  "level": "1",
  "url": "sec-curvature.html",
  "type": "Section",
  "number": "2.5",
  "title": "Curvature and Acceleration",
  "body": " Curvature and Acceleration  Given a curve , it is often helpful to consider its acceleration within the TNB frame.  As we do in studying circular motion in physics, we will write for the speed. Then, recalling , , which we can rearrange to write . Computing the derivative, we have So we have shown the following.    Let be a curve. Then the acceleration vector lies in the plane spanned by and . In particular, the tangential component of acceleration is the derivative of speed , and the normal component is .      Let be a curve. The curvature of , denoted , is the magnitude of its acceleration due to its shape; that is, the acceleration of the arc length parameterization of the curve.         Note that the arc length parameterization is precisely that with constant unit speed . Thus , so there is no tangential component of acceleration. Therefore the magnitude of acceleration is simply , which we compute as .    While the curvature has a nice form in terms of the arc length parameterization, recall that it is often difficult or impossible to reparameterize in terms of arc length.    Let be a curve. Then the curvature can be written as and also .    The first formula follows from the chain rule: .  For the second formula, we compute Taking the magnitude and rearranging yields .      We can write the normal component of acceleration as .           Compute the curvature for the circle for a fixed positive number .     (with ) and . Since and are orthogonal and each has magnitude , we have , so .    As a consequence, we see that for constant speed circular motion, the acceleration is .    Since a circle of radius has constant curvature , we can think of the curvature of an arbitrary curve as telling us the radius of the circle that best approximates the shape of that curve.      Compute the curvature of the helix .    with , and so and . Then .    Curvature describes how a curve is curving within the tangent-normal plane (i.e. the plane spanned by and ). We need a different quantity, which we call torsion , to describe how this plane itself is changing.    Let be a curve. The torsion of , denoted , is the magnitude of the derivative of the binormal vector     Recall from the Frenet-Serret formula that , so one way to compute the torsion is .  Similar to , it is possible to find an expression for in terms of the original parameterization, but it is neither enlightening nor useful, so we mention it here but do not prove it: .  "
},
{
  "id": "sec-curvature-4",
  "level": "2",
  "url": "sec-curvature.html#sec-curvature-4",
  "type": "Theorem",
  "number": "2.5.1",
  "title": "",
  "body": "  Let be a curve. Then the acceleration vector lies in the plane spanned by and . In particular, the tangential component of acceleration is the derivative of speed , and the normal component is .   "
},
{
  "id": "def-curvature",
  "level": "2",
  "url": "sec-curvature.html#def-curvature",
  "type": "Definition",
  "number": "2.5.2",
  "title": "",
  "body": "  Let be a curve. The curvature of , denoted , is the magnitude of its acceleration due to its shape; that is, the acceleration of the arc length parameterization of the curve.   "
},
{
  "id": "sec-curvature-6",
  "level": "2",
  "url": "sec-curvature.html#sec-curvature-6",
  "type": "Observation",
  "number": "2.5.3",
  "title": "",
  "body": "     Note that the arc length parameterization is precisely that with constant unit speed . Thus , so there is no tangential component of acceleration. Therefore the magnitude of acceleration is simply , which we compute as .   "
},
{
  "id": "thm-curvature",
  "level": "2",
  "url": "sec-curvature.html#thm-curvature",
  "type": "Theorem",
  "number": "2.5.4",
  "title": "",
  "body": "  Let be a curve. Then the curvature can be written as and also .    The first formula follows from the chain rule: .  For the second formula, we compute Taking the magnitude and rearranging yields .   "
},
{
  "id": "sec-curvature-9",
  "level": "2",
  "url": "sec-curvature.html#sec-curvature-9",
  "type": "Corollary",
  "number": "2.5.5",
  "title": "",
  "body": "  We can write the normal component of acceleration as .        "
},
{
  "id": "sec-curvature-10",
  "level": "2",
  "url": "sec-curvature.html#sec-curvature-10",
  "type": "Activity",
  "number": "2.5.6",
  "title": "",
  "body": "  Compute the curvature for the circle for a fixed positive number .     (with ) and . Since and are orthogonal and each has magnitude , we have , so .   "
},
{
  "id": "sec-curvature-12",
  "level": "2",
  "url": "sec-curvature.html#sec-curvature-12",
  "type": "Remark",
  "number": "2.5.7",
  "title": "",
  "body": "  Since a circle of radius has constant curvature , we can think of the curvature of an arbitrary curve as telling us the radius of the circle that best approximates the shape of that curve.   "
},
{
  "id": "sec-curvature-13",
  "level": "2",
  "url": "sec-curvature.html#sec-curvature-13",
  "type": "Activity",
  "number": "2.5.8",
  "title": "",
  "body": "  Compute the curvature of the helix .    with , and so and . Then .   "
},
{
  "id": "sec-curvature-14",
  "level": "2",
  "url": "sec-curvature.html#sec-curvature-14",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "torsion "
},
{
  "id": "def-torsion",
  "level": "2",
  "url": "sec-curvature.html#def-torsion",
  "type": "Definition",
  "number": "2.5.9",
  "title": "",
  "body": "  Let be a curve. The torsion of , denoted , is the magnitude of the derivative of the binormal vector    "
},
{
  "id": "sec-multivariable",
  "level": "1",
  "url": "sec-multivariable.html",
  "type": "Section",
  "number": "3.1",
  "title": "Multivariable",
  "body": " Multivariable  In the previous chapter we learned about functions , which we called vector-valued functions. In this chapter, we will explore functions .    A function for some is called a multivariable function .     We work with multivariable functions every day.    For every point in the U.S., we can define a function to be the current temperature at that point.    For every point in California, we can define a function to be the height above sea level of that point.    For constants and , we can define a function . This function describes the pressure of moles of an ideal gas as a function of its temperature and volume ( is the ideal gas constant, roughly ).     A very common situation is a function of two variables . In this case we often write (analagous to how we might write a regular function as ), and can draw a 3-dimensional picture of the graph.   The graph of      Note that the graph of a two variable function in is a surface .  One way to try to understand what the graph of a multivariable function looks like is to make a 2D plot of what are colloquially called contours.   A contour map of a well known location in California. The lines are isohypses, or contours, which connect points of the same elevation. On this map each contour is spaced 50m of elevation apart.    In addition to functions like , we also can investigate surfaces defined implicitly as using many of the same techniques.   For a surface , the traces are the two dimensional plots where one of the variables is held constant.  For example, the -traces is a plot containing graphs of the curves for a selection of fixed values of .  When , the -traces are the level curves of the function .     Consider the surface      Draw the -traces.       f(x,y)=x^2+y^2  a=2.5               Draw the -traces.       f(x,z)=x^2+4*z^2  a=2.5               Draw the -traces.       f(y,z)=y^2+4*z^2  a=2.5               Draw the surface.            Consider the surface      Draw the -traces.       f(x,y)=x^2+y^2  a=3               Draw the -traces.       f(x,z)=x^2-z^2  a=5               Draw the -traces.       f(y,z)=y^2-z^2  a=5               Draw the surface.            Consider the surface      Draw the -traces.       f(x,y)=x^2-9*y^2  a=9               Draw the -traces.       f(x,z)=x^2-9*z^2  a=9               Draw the -traces.       f(y,z)=-9*y^2-9*z^2  a=3               Draw the surface.            Consider the surface     Draw the -traces.    Draw the -traces.    Draw the -traces.     Draw the surface.            Consider the surface     Draw the -traces.    Draw the -traces.    Draw the -traces.     Draw the surface.          "
},
{
  "id": "def-multivariable-function",
  "level": "2",
  "url": "sec-multivariable.html#def-multivariable-function",
  "type": "Definition",
  "number": "3.1.1",
  "title": "",
  "body": "  A function for some is called a multivariable function .   "
},
{
  "id": "sec-multivariable-4",
  "level": "2",
  "url": "sec-multivariable.html#sec-multivariable-4",
  "type": "Example",
  "number": "3.1.2",
  "title": "",
  "body": " We work with multivariable functions every day.    For every point in the U.S., we can define a function to be the current temperature at that point.    For every point in California, we can define a function to be the height above sea level of that point.    For constants and , we can define a function . This function describes the pressure of moles of an ideal gas as a function of its temperature and volume ( is the ideal gas constant, roughly ).    "
},
{
  "id": "figure-3d-graph-ex1",
  "level": "2",
  "url": "sec-multivariable.html#figure-3d-graph-ex1",
  "type": "Figure",
  "number": "3.1.3",
  "title": "",
  "body": " The graph of     "
},
{
  "id": "sec-multivariable-7",
  "level": "2",
  "url": "sec-multivariable.html#sec-multivariable-7",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "surface "
},
{
  "id": "fig-contour",
  "level": "2",
  "url": "sec-multivariable.html#fig-contour",
  "type": "Figure",
  "number": "3.1.4",
  "title": "",
  "body": " A contour map of a well known location in California. The lines are isohypses, or contours, which connect points of the same elevation. On this map each contour is spaced 50m of elevation apart.   "
},
{
  "id": "sec-multivariable-11",
  "level": "2",
  "url": "sec-multivariable.html#sec-multivariable-11",
  "type": "Definition",
  "number": "3.1.5",
  "title": "",
  "body": " For a surface , the traces are the two dimensional plots where one of the variables is held constant.  For example, the -traces is a plot containing graphs of the curves for a selection of fixed values of .  When , the -traces are the level curves of the function .  "
},
{
  "id": "sec-multivariable-12",
  "level": "2",
  "url": "sec-multivariable.html#sec-multivariable-12",
  "type": "Activity",
  "number": "3.1.6",
  "title": "",
  "body": "  Consider the surface      Draw the -traces.       f(x,y)=x^2+y^2  a=2.5               Draw the -traces.       f(x,z)=x^2+4*z^2  a=2.5               Draw the -traces.       f(y,z)=y^2+4*z^2  a=2.5               Draw the surface.         "
},
{
  "id": "sec-multivariable-13",
  "level": "2",
  "url": "sec-multivariable.html#sec-multivariable-13",
  "type": "Activity",
  "number": "3.1.7",
  "title": "",
  "body": "  Consider the surface      Draw the -traces.       f(x,y)=x^2+y^2  a=3               Draw the -traces.       f(x,z)=x^2-z^2  a=5               Draw the -traces.       f(y,z)=y^2-z^2  a=5               Draw the surface.         "
},
{
  "id": "sec-multivariable-14",
  "level": "2",
  "url": "sec-multivariable.html#sec-multivariable-14",
  "type": "Activity",
  "number": "3.1.8",
  "title": "",
  "body": "  Consider the surface      Draw the -traces.       f(x,y)=x^2-9*y^2  a=9               Draw the -traces.       f(x,z)=x^2-9*z^2  a=9               Draw the -traces.       f(y,z)=-9*y^2-9*z^2  a=3               Draw the surface.         "
},
{
  "id": "sec-multivariable-15",
  "level": "2",
  "url": "sec-multivariable.html#sec-multivariable-15",
  "type": "Activity",
  "number": "3.1.9",
  "title": "",
  "body": "  Consider the surface     Draw the -traces.    Draw the -traces.    Draw the -traces.     Draw the surface.         "
},
{
  "id": "sec-multivariable-16",
  "level": "2",
  "url": "sec-multivariable.html#sec-multivariable-16",
  "type": "Activity",
  "number": "3.1.10",
  "title": "",
  "body": "  Consider the surface     Draw the -traces.    Draw the -traces.    Draw the -traces.     Draw the surface.         "
},
{
  "id": "appendix-set-builder",
  "level": "1",
  "url": "appendix-set-builder.html",
  "type": "Section",
  "number": "A.1",
  "title": "Sets",
  "body": " Sets   We will work with a number of sets in this class. Common sets are  , the set of natural numbers.   Many authors will define the natural numbers to also include .   , the set of integers.  , the set of rational numbers.  , the set of real numbers defined in .       To describe which expressions (or \"elements\") belong to a set, we use the symbol to denote \"is an element of\", and to denote \"is not an element of\". For example, we might write , read as \" is an element of the rational numbers\", or to mean \" is not an element of the rationals\" (perhaps more colloquially we might say that as \" is not rational\").      Determine which of the following are true statements.                         False.  False.  False.  False.  True.  True.  True.  True.  False.      We will use the symbol to denote a containment relation between sets. That is, if we write for two sets and , we mean that is contained in , i.e. is a subset of .    Among the sets in , we have .    Set builder notation is a way to efficiently describe a set or a subset. It is an expression of the form , where The curly braces and denote a set, and means \"such that\". is called the predicate , and evaluates to true for members of the set.  To specify a subset of a given set , we would write for an appropriate predicate .     is the natural numbers .  is the interval .  is the even integers.      Describe the following sets.      These are the odd integers.                   or       Describe the following sets using set builder notation.    The interval .       The set of integers that are multiples of 3.       The set of natural numbers that are perfect squares.        The empty set is denoted or .   "
},
{
  "id": "def-number-sets",
  "level": "2",
  "url": "appendix-set-builder.html#def-number-sets",
  "type": "Definition",
  "number": "A.1.1",
  "title": "",
  "body": " We will work with a number of sets in this class. Common sets are  , the set of natural numbers.   Many authors will define the natural numbers to also include .   , the set of integers.  , the set of rational numbers.  , the set of real numbers defined in .    "
},
{
  "id": "def-set-notation",
  "level": "2",
  "url": "appendix-set-builder.html#def-set-notation",
  "type": "Definition",
  "number": "A.1.2",
  "title": "",
  "body": "  To describe which expressions (or \"elements\") belong to a set, we use the symbol to denote \"is an element of\", and to denote \"is not an element of\". For example, we might write , read as \" is an element of the rational numbers\", or to mean \" is not an element of the rationals\" (perhaps more colloquially we might say that as \" is not rational\").   "
},
{
  "id": "appendix-set-builder-4",
  "level": "2",
  "url": "appendix-set-builder.html#appendix-set-builder-4",
  "type": "Activity",
  "number": "A.1.3",
  "title": "",
  "body": "  Determine which of the following are true statements.                         False.  False.  False.  False.  True.  True.  True.  True.  False.    "
},
{
  "id": "appendix-set-builder-5",
  "level": "2",
  "url": "appendix-set-builder.html#appendix-set-builder-5",
  "type": "Definition",
  "number": "A.1.4",
  "title": "",
  "body": " We will use the symbol to denote a containment relation between sets. That is, if we write for two sets and , we mean that is contained in , i.e. is a subset of .  "
},
{
  "id": "appendix-set-builder-6",
  "level": "2",
  "url": "appendix-set-builder.html#appendix-set-builder-6",
  "type": "Example",
  "number": "A.1.5",
  "title": "",
  "body": " Among the sets in , we have .  "
},
{
  "id": "appendix-set-builder-7",
  "level": "2",
  "url": "appendix-set-builder.html#appendix-set-builder-7",
  "type": "Definition",
  "number": "A.1.6",
  "title": "",
  "body": " Set builder notation is a way to efficiently describe a set or a subset. It is an expression of the form , where The curly braces and denote a set, and means \"such that\". is called the predicate , and evaluates to true for members of the set.  To specify a subset of a given set , we would write for an appropriate predicate .  "
},
{
  "id": "appendix-set-builder-8",
  "level": "2",
  "url": "appendix-set-builder.html#appendix-set-builder-8",
  "type": "Example",
  "number": "A.1.7",
  "title": "",
  "body": "  is the natural numbers .  is the interval .  is the even integers.   "
},
{
  "id": "appendix-set-builder-9",
  "level": "2",
  "url": "appendix-set-builder.html#appendix-set-builder-9",
  "type": "Activity",
  "number": "A.1.8",
  "title": "",
  "body": "  Describe the following sets.      These are the odd integers.                   or    "
},
{
  "id": "appendix-set-builder-10",
  "level": "2",
  "url": "appendix-set-builder.html#appendix-set-builder-10",
  "type": "Activity",
  "number": "A.1.9",
  "title": "",
  "body": "  Describe the following sets using set builder notation.    The interval .       The set of integers that are multiples of 3.       The set of natural numbers that are perfect squares.      "
},
{
  "id": "appendix-set-builder-11",
  "level": "2",
  "url": "appendix-set-builder.html#appendix-set-builder-11",
  "type": "Definition",
  "number": "A.1.10",
  "title": "",
  "body": " The empty set is denoted or .  "
},
{
  "id": "appendix-vectors",
  "level": "1",
  "url": "appendix-vectors.html",
  "type": "Section",
  "number": "A.2",
  "title": "Vectors",
  "body": " Vectors   Dot Products  The dot product is a way to measure angles between vectors. Let and be vectors in .      u=(4,3)  v=(-1,4)   \\vec{u}  \\vec{v}  \\vec{u}-\\vec{v}   \\theta       The angle between the vectors and .   Then by the law of cosines, we have . Noting that , we have . Then     Let with and . Then the dot product of and is .  Note that the dot product of two vectors produces a scalar .     The angle between the vectors and is given by .   An immediate consequence of this is:    Let . Then and are orthogonal if and only if .     and are orthogonal precisely when , which happens if and only if .    A second immediate and also useful consquence is:    For any , .         Because of its simple algebraic definition, it is straightforward to see that the dot product has a number of useful properties.    Let and . Then                 Cross Products  Given two vectors , we often need to find a third vector that is orthogonal to both and ; equivalently, should be a vector that is orthogonal (or normal) to the plane spanned by and . We will use to represent this operation, and investigate properties we desire it to have in order to define it.     Find a vector orthogonal to both and .      Find a vector orthogonal to both and .      Find a vector orthogonal to both and .      Find a vector orthogonal to both and .      Since there is an entire plane's worth of vectors orthogonal to a single vector and no good way to choose among them, we will insist for any vector . Similarly, we will have .   To make a definition of , we will have to make some choices. The usual convention is to have a right-handed coordinate system and set   We would like our operation to distribute, in which case we have Thus we have   Now, let and . Then we would have     Let and . We define the cross product as     It is straightforward to check the following.   Let . Then                 Our definition of the cross product is not the easiest thing to memorize. Here is a presentation that is easier to remember.    Let and . Then        Compute .      Find a vector orthogonal to both and .     The cross product is anticommutative ; that is, for , . As a consequence, note that      Let . Then where is the angle between the two vectors.    Note that is the area of the parallelogram spanned by the two vectors. Without loss of generality, write and . Then , which by definition is the area of the parallelogram.    "
},
{
  "id": "appendix-vectors-2-2",
  "level": "2",
  "url": "appendix-vectors.html#appendix-vectors-2-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "dot product "
},
{
  "id": "fig-dot-product",
  "level": "2",
  "url": "appendix-vectors.html#fig-dot-product",
  "type": "Figure",
  "number": "A.2.1",
  "title": "",
  "body": "    u=(4,3)  v=(-1,4)   \\vec{u}  \\vec{v}  \\vec{u}-\\vec{v}   \\theta       The angle between the vectors and .  "
},
{
  "id": "def-dot-product",
  "level": "2",
  "url": "appendix-vectors.html#def-dot-product",
  "type": "Definition",
  "number": "A.2.2",
  "title": "",
  "body": "  Let with and . Then the dot product of and is .  Note that the dot product of two vectors produces a scalar .   "
},
{
  "id": "appendix-vectors-2-6",
  "level": "2",
  "url": "appendix-vectors.html#appendix-vectors-2-6",
  "type": "Observation",
  "number": "A.2.3",
  "title": "",
  "body": " The angle between the vectors and is given by .  "
},
{
  "id": "fact-dot-product-orthogonal",
  "level": "2",
  "url": "appendix-vectors.html#fact-dot-product-orthogonal",
  "type": "Fact",
  "number": "A.2.4",
  "title": "",
  "body": "  Let . Then and are orthogonal if and only if .     and are orthogonal precisely when , which happens if and only if .   "
},
{
  "id": "fact-dot-product-norm",
  "level": "2",
  "url": "appendix-vectors.html#fact-dot-product-norm",
  "type": "Fact",
  "number": "A.2.5",
  "title": "",
  "body": "  For any , .        "
},
{
  "id": "fact-dot-product-properties",
  "level": "2",
  "url": "appendix-vectors.html#fact-dot-product-properties",
  "type": "Fact",
  "number": "A.2.6",
  "title": "",
  "body": "  Let and . Then              "
},
{
  "id": "appendix-vectors-3-3",
  "level": "2",
  "url": "appendix-vectors.html#appendix-vectors-3-3",
  "type": "Activity",
  "number": "A.2.7",
  "title": "",
  "body": "   Find a vector orthogonal to both and .      Find a vector orthogonal to both and .      Find a vector orthogonal to both and .      Find a vector orthogonal to both and .    "
},
{
  "id": "appendix-vectors-3-4",
  "level": "2",
  "url": "appendix-vectors.html#appendix-vectors-3-4",
  "type": "Remark",
  "number": "A.2.8",
  "title": "",
  "body": " Since there is an entire plane's worth of vectors orthogonal to a single vector and no good way to choose among them, we will insist for any vector . Similarly, we will have .  "
},
{
  "id": "appendix-vectors-3-5",
  "level": "2",
  "url": "appendix-vectors.html#appendix-vectors-3-5",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "right-handed coordinate system "
},
{
  "id": "def-cross-product",
  "level": "2",
  "url": "appendix-vectors.html#def-cross-product",
  "type": "Definition",
  "number": "A.2.9",
  "title": "",
  "body": "  Let and . We define the cross product as    "
},
{
  "id": "appendix-vectors-3-10",
  "level": "2",
  "url": "appendix-vectors.html#appendix-vectors-3-10",
  "type": "Observation",
  "number": "A.2.10",
  "title": "",
  "body": " Let . Then                "
},
{
  "id": "fact-cross-product-determinant",
  "level": "2",
  "url": "appendix-vectors.html#fact-cross-product-determinant",
  "type": "Fact",
  "number": "A.2.11",
  "title": "",
  "body": "  Let and . Then    "
},
{
  "id": "appendix-vectors-4",
  "level": "2",
  "url": "appendix-vectors.html#appendix-vectors-4",
  "type": "Activity",
  "number": "A.2.12",
  "title": "",
  "body": "  Compute .   "
},
{
  "id": "appendix-vectors-5",
  "level": "2",
  "url": "appendix-vectors.html#appendix-vectors-5",
  "type": "Activity",
  "number": "A.2.13",
  "title": "",
  "body": "  Find a vector orthogonal to both and .   "
},
{
  "id": "appendix-vectors-6",
  "level": "2",
  "url": "appendix-vectors.html#appendix-vectors-6",
  "type": "Observation",
  "number": "A.2.14",
  "title": "",
  "body": " The cross product is anticommutative ; that is, for , . As a consequence, note that   "
},
{
  "id": "thm-cross-product-magnitude",
  "level": "2",
  "url": "appendix-vectors.html#thm-cross-product-magnitude",
  "type": "Theorem",
  "number": "A.2.15",
  "title": "",
  "body": "  Let . Then where is the angle between the two vectors.    Note that is the area of the parallelogram spanned by the two vectors. Without loss of generality, write and . Then , which by definition is the area of the parallelogram.   "
},
{
  "id": "appendix-problem-set1",
  "level": "1",
  "url": "appendix-problem-set1.html",
  "type": "Section",
  "number": "B.1",
  "title": "Problem Set 1",
  "body": " Problem Set 1     Determine if the sequence converges or diverges.      Determine if the sequence converges or diverges.      Determine if the sequence converges or diverges.      Determine if the sequence converges or diverges.      Determine if the sequence converges or diverges.      Let be a sequence defined by Does converge or diverge?      Let be a sequence defined by Does converge or diverge?      Prove that the sequence converges to if and only if converges to .      (Tricky) Determine if the sequence converges or diverges.      (Tricky) Determine if the sequence converges or diverges.     "
},
{
  "id": "appendix-problem-set1-2-1",
  "level": "2",
  "url": "appendix-problem-set1.html#appendix-problem-set1-2-1",
  "type": "Exercise",
  "number": "B.1.1",
  "title": "",
  "body": "  Determine if the sequence converges or diverges.   "
},
{
  "id": "appendix-problem-set1-2-2",
  "level": "2",
  "url": "appendix-problem-set1.html#appendix-problem-set1-2-2",
  "type": "Exercise",
  "number": "B.1.2",
  "title": "",
  "body": "  Determine if the sequence converges or diverges.   "
},
{
  "id": "appendix-problem-set1-2-3",
  "level": "2",
  "url": "appendix-problem-set1.html#appendix-problem-set1-2-3",
  "type": "Exercise",
  "number": "B.1.3",
  "title": "",
  "body": "  Determine if the sequence converges or diverges.   "
},
{
  "id": "appendix-problem-set1-2-4",
  "level": "2",
  "url": "appendix-problem-set1.html#appendix-problem-set1-2-4",
  "type": "Exercise",
  "number": "B.1.4",
  "title": "",
  "body": "  Determine if the sequence converges or diverges.   "
},
{
  "id": "appendix-problem-set1-2-5",
  "level": "2",
  "url": "appendix-problem-set1.html#appendix-problem-set1-2-5",
  "type": "Exercise",
  "number": "B.1.5",
  "title": "",
  "body": "  Determine if the sequence converges or diverges.   "
},
{
  "id": "appendix-problem-set1-2-6",
  "level": "2",
  "url": "appendix-problem-set1.html#appendix-problem-set1-2-6",
  "type": "Exercise",
  "number": "B.1.6",
  "title": "",
  "body": "  Let be a sequence defined by Does converge or diverge?   "
},
{
  "id": "appendix-problem-set1-2-7",
  "level": "2",
  "url": "appendix-problem-set1.html#appendix-problem-set1-2-7",
  "type": "Exercise",
  "number": "B.1.7",
  "title": "",
  "body": "  Let be a sequence defined by Does converge or diverge?   "
},
{
  "id": "appendix-problem-set1-2-8",
  "level": "2",
  "url": "appendix-problem-set1.html#appendix-problem-set1-2-8",
  "type": "Exercise",
  "number": "B.1.8",
  "title": "",
  "body": "  Prove that the sequence converges to if and only if converges to .   "
},
{
  "id": "appendix-problem-set1-2-9",
  "level": "2",
  "url": "appendix-problem-set1.html#appendix-problem-set1-2-9",
  "type": "Exercise",
  "number": "B.1.9",
  "title": "",
  "body": "  (Tricky) Determine if the sequence converges or diverges.   "
},
{
  "id": "appendix-problem-set1-2-10",
  "level": "2",
  "url": "appendix-problem-set1.html#appendix-problem-set1-2-10",
  "type": "Exercise",
  "number": "B.1.10",
  "title": "",
  "body": "  (Tricky) Determine if the sequence converges or diverges.   "
},
{
  "id": "appendix-problem-set2",
  "level": "1",
  "url": "appendix-problem-set2.html",
  "type": "Section",
  "number": "B.2",
  "title": "Problem Set 2",
  "body": " Problem Set 2     Determine if the series converges or diverges.      Determine if the series converges or diverges.      Determine if the series converges or diverges.      Determine if the series converges or diverges.      Determine if the series converges or diverges.    Use .      Determine if the series converges or diverges.     "
},
{
  "id": "appendix-problem-set2-2-1",
  "level": "2",
  "url": "appendix-problem-set2.html#appendix-problem-set2-2-1",
  "type": "Exercise",
  "number": "B.2.1",
  "title": "",
  "body": "  Determine if the series converges or diverges.   "
},
{
  "id": "appendix-problem-set2-2-2",
  "level": "2",
  "url": "appendix-problem-set2.html#appendix-problem-set2-2-2",
  "type": "Exercise",
  "number": "B.2.2",
  "title": "",
  "body": "  Determine if the series converges or diverges.   "
},
{
  "id": "appendix-problem-set2-2-3",
  "level": "2",
  "url": "appendix-problem-set2.html#appendix-problem-set2-2-3",
  "type": "Exercise",
  "number": "B.2.3",
  "title": "",
  "body": "  Determine if the series converges or diverges.   "
},
{
  "id": "appendix-problem-set2-2-4",
  "level": "2",
  "url": "appendix-problem-set2.html#appendix-problem-set2-2-4",
  "type": "Exercise",
  "number": "B.2.4",
  "title": "",
  "body": "  Determine if the series converges or diverges.   "
},
{
  "id": "appendix-problem-set2-2-5",
  "level": "2",
  "url": "appendix-problem-set2.html#appendix-problem-set2-2-5",
  "type": "Exercise",
  "number": "B.2.5",
  "title": "",
  "body": "  Determine if the series converges or diverges.    Use .   "
},
{
  "id": "appendix-problem-set2-2-6",
  "level": "2",
  "url": "appendix-problem-set2.html#appendix-problem-set2-2-6",
  "type": "Exercise",
  "number": "B.2.6",
  "title": "",
  "body": "  Determine if the series converges or diverges.   "
},
{
  "id": "appendix-problem-set3",
  "level": "1",
  "url": "appendix-problem-set3.html",
  "type": "Section",
  "number": "B.3",
  "title": "Problem Set 3",
  "body": " Problem Set 3     Find the Taylor series for centered at , and determine its interval of convergence.      Find the Taylor series for centered at , and determine its interval of convergence.      Find the Taylor series for centered at , and determine its interval of convergence.      Find the Taylor series for centered at , and determine its interval of convergence.   Do not compute this directly.     Determine the sum of the alternating series     Use your work in the previous question      Find a power series expression for .     "
},
{
  "id": "appendix-problem-set3-2-1",
  "level": "2",
  "url": "appendix-problem-set3.html#appendix-problem-set3-2-1",
  "type": "Exercise",
  "number": "B.3.1",
  "title": "",
  "body": "  Find the Taylor series for centered at , and determine its interval of convergence.   "
},
{
  "id": "appendix-problem-set3-2-2",
  "level": "2",
  "url": "appendix-problem-set3.html#appendix-problem-set3-2-2",
  "type": "Exercise",
  "number": "B.3.2",
  "title": "",
  "body": "  Find the Taylor series for centered at , and determine its interval of convergence.   "
},
{
  "id": "appendix-problem-set3-2-3",
  "level": "2",
  "url": "appendix-problem-set3.html#appendix-problem-set3-2-3",
  "type": "Exercise",
  "number": "B.3.3",
  "title": "",
  "body": "  Find the Taylor series for centered at , and determine its interval of convergence.   "
},
{
  "id": "appendix-problem-set3-2-4",
  "level": "2",
  "url": "appendix-problem-set3.html#appendix-problem-set3-2-4",
  "type": "Exercise",
  "number": "B.3.4",
  "title": "",
  "body": "  Find the Taylor series for centered at , and determine its interval of convergence.   Do not compute this directly.  "
},
{
  "id": "appendix-problem-set3-2-5",
  "level": "2",
  "url": "appendix-problem-set3.html#appendix-problem-set3-2-5",
  "type": "Exercise",
  "number": "B.3.5",
  "title": "",
  "body": "  Determine the sum of the alternating series     Use your work in the previous question   "
},
{
  "id": "appendix-problem-set3-2-6",
  "level": "2",
  "url": "appendix-problem-set3.html#appendix-problem-set3-2-6",
  "type": "Exercise",
  "number": "B.3.6",
  "title": "",
  "body": "  Find a power series expression for .   "
},
{
  "id": "appendix-problem-set4",
  "level": "1",
  "url": "appendix-problem-set4.html",
  "type": "Section",
  "number": "B.4",
  "title": "Problem Set 4",
  "body": " Problem Set 4     Find the length of the helix on the interval .      Compute each of the following:                    .       Compute the TNB frame for the curve .      Consider the curve .     Compute the curvature.      At what point does the curve have maximum curvature?      "
},
{
  "id": "appendix-problem-set4-2-1",
  "level": "2",
  "url": "appendix-problem-set4.html#appendix-problem-set4-2-1",
  "type": "Exercise",
  "number": "B.4.1",
  "title": "",
  "body": "  Find the length of the helix on the interval .   "
},
{
  "id": "appendix-problem-set4-2-2",
  "level": "2",
  "url": "appendix-problem-set4.html#appendix-problem-set4-2-2",
  "type": "Exercise",
  "number": "B.4.2",
  "title": "",
  "body": "  Compute each of the following:                    .    "
},
{
  "id": "appendix-problem-set4-2-3",
  "level": "2",
  "url": "appendix-problem-set4.html#appendix-problem-set4-2-3",
  "type": "Exercise",
  "number": "B.4.3",
  "title": "",
  "body": "  Compute the TNB frame for the curve .   "
},
{
  "id": "appendix-problem-set4-2-4",
  "level": "2",
  "url": "appendix-problem-set4.html#appendix-problem-set4-2-4",
  "type": "Exercise",
  "number": "B.4.4",
  "title": "",
  "body": "  Consider the curve .     Compute the curvature.      At what point does the curve have maximum curvature?    "
}
]

var ptx_lunr_idx = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('body')
  this.metadataWhitelist = ['position']

  ptx_lunr_docs.forEach(function (doc) {
    this.add(doc)
  }, this)
})
