let timerInterval;
let audio;
let isRunning = false;
let totalTime = 0;
const timerLast = _('timer-last');
const timerTime = _('timer-time');

function calculate(){
	const hours = input.get('hours').number().val();
	const minutes = input.get('minutes').number().val();
	const seconds = input.get('seconds').number().val();

	if(!totalTime) {
		totalTime = hours * 3600 + minutes * 60 + seconds;
	}
	
	if(!totalTime){
		input.error('seconds', 'Select time')
		return;
	}

	if(isRunning) {
		stop();
		return;
	}

	_('action-button').innerText = 'Stop';

	setTimeText(hours, minutes, seconds);

	const updateCountdown = () => {
		const hrs = Math.floor(totalTime / 3600);
		const mins = Math.floor((totalTime % 3600) / 60);
		const secs = totalTime % 60;

		timerLast.innerText = `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;

		if (totalTime <= 0) {
			clearInterval(timerInterval);
			timerLast.innerText = "00:00:00"./assets/audio/sound-${soundIndex}.mp3`);
	audio.play();
};

const Cancel = () => {
	stop();
	stopSound();
	totalTime = 0;
	timerLast.innerText = "00:00:00";
};
const stopSound = () => {
	if (audio) {
		audio.pause();
		audio.currentTime = 0;
	}
};

const stop = () => {
	clearInterval(timerInterval);
	isRunning = false;
	_('action-button').innerText = 'Start';
}

function setTimeText(hrs, mins, secs) {
	timerTime.innerText = `${hrs ? `${pluralNumber(hrs, 'h')} ` : ""}${mins ? `${pluralNumber(mins, 'm')} ` : ""}${secs ? `${pluralNumber(secs, 's')}` : ""}`
}

function setTime(event, hours, minutes, seconds) {
	event.preventDefault();
	_('hours').value = hours;
	_('minutes').value = minutes;
	_('seconds').value = seconds;
	setTimeText(hours, minutes, seconds);
	Cancel();
}

function pluralNumber(number, label) {

	if (label === 'h') return number === 1 ? number + ' hour' : number + ' hours';

	if (label === 'm') return number === 1 ? number + ' minute' : number + ' minutes';

	if (label === 's') return number === 1 ? number + ' second' : number + ' seconds';
}