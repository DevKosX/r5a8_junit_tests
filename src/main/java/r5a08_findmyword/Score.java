package r5a08_findmyword;
import java.util.Arrays;
public class Score {

    private final String correct;
    private Letter[] results;


    public Score(String correct) {
        this.correct=correct;
        this.results = new Letter[correct.length()];
        Arrays.fill(this.results, Letter.INCORRECT);
    }

    public Letter letter(int i){
        return results[i];
    }

    public void assess(int position, String attempt){
        char attemptChar = attempt.charAt(position);
        if (isCorrectLetter(position, attempt)){
            results[position]= Letter.CORRECT;
        } else if (isPartiallyCorrect(attemptChar)) {
            results[position] = Letter.PART_CORRECT;
        } else {
            results[position] = Letter.INCORRECT;
        }

    }

    private boolean isCorrectLetter(int position, String attempt){
        return this.correct.charAt(position) == attempt.charAt(position);
    }

    private boolean isPartiallyCorrect(char c){
        return correct.indexOf(c) != -1;
    }
}